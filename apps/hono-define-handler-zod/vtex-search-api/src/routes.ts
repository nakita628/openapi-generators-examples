import { defineHandler } from 'hono/factory'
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

export type AplicativosDeTV = z.infer<typeof AplicativosDeTVSchema>

export const BrandSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({ examples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }] })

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

export type CategoriesTree = z.infer<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = z.object({
  EstimatedTimeSpanToDelivery: z.string().exactOptional(),
  Price: z.number().exactOptional(),
  TypeName: z.string().exactOptional(),
})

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

export type Region2 = z.infer<typeof Region2Schema>

export const DeliverySlaSampleSchema = z
  .object({
    DeliverySlaPerTypes: z.array(DeliverySlaPerType2Schema).meta({ description: '' }),
    Region: Region2Schema,
  })
  .meta({ examples: [{ DeliverySlaPerTypes: [], Region: null }] })

export type DeliverySlaSample = z.infer<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = z
  .object({ EstimatedTimeSpanToDelivery: z.string(), Price: z.number(), TypeName: z.string() })
  .meta({
    examples: [{ EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' }],
  })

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

export type Installment = z.infer<typeof InstallmentSchema>

export const CommertialOfferSchema = z.object({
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

export type CommertialOffer = z.infer<typeof CommertialOfferSchema>

export const DepartmentSchema = z
  .object({ Link: z.string(), Name: z.string(), Quantity: z.int32() })
  .meta({ examples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }] })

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

export type Image = z.infer<typeof ImageSchema>

export const ReferenceIdSchema = z
  .object({ Key: z.string(), Value: z.string() })
  .meta({ examples: [{ Key: 'RefId', Value: '969697' }] })

export type ReferenceId = z.infer<typeof ReferenceIdSchema>

export const SellerSchema = z.object({
  addToCartLink: z.string(),
  commertialOffer: CommertialOfferSchema,
  sellerDefault: z.boolean(),
  sellerId: z.string(),
  sellerName: z.string(),
})

export type Seller = z.infer<typeof SellerSchema>

export const ItemSchema = z.object({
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

export type Item = z.infer<typeof ItemSchema>

export const ExampleSchema = z.object({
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

export type Example3 = z.infer<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCatalogSystemPubFacetsCategoryCategoryIdHandler = defineHandler({
  param: z.object({ categoryId: z.string().meta({ examples: ['1'] }) }),
  query: z.object({
    _from: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    _to: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(
    z
      .object({
        Id: z.int().meta({ description: "Category's facet ID.", examples: [45] }),
        Name: z
          .string()
          .meta({ description: "Category's facet name.", examples: ['Tamanho Global'] }),
      })
      .meta({
        description: "Object with name and ID of the category's facet.",
        examples: [{ Id: 45, Name: 'Tamanho Global' }],
      }),
  ),
})

export const getApiCatalogSystemPubFacetsSearchTermHandler = defineHandler({
  param: z.object({ term: z.string().meta({ examples: ['2'] }) }),
  query: z.object({
    map: z.string().meta({ examples: ['c'] }),
    _from: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    _to: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.object({
    Brands: z
      .array(
        z
          .object({
            Link: z
              .string()
              .meta({
                description: 'Link of the facet.',
                examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
              }),
            LinkEncoded: z
              .string()
              .meta({
                description: 'Enconded link of the facet.',
                examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
              }),
            Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['b'] }),
            Name: z.string().meta({ description: 'Brand name.', examples: ['Merch XP'] }),
            Position: z
              .int()
              .nullable()
              .meta({ description: 'Position of the facet.', examples: [1] }),
            Quantity: z.int().meta({ description: 'Quantity of facets.', examples: [2] }),
            Value: z.string().meta({ description: 'Value of the facet.', examples: ['Merch-XP'] }),
          })
          .meta({
            examples: [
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
      )
      .meta({
        description: 'Array of general information about the brands.',
        examples: [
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
    CategoriesTrees: z
      .array(
        z
          .object({
            Children: z
              .array(
                z
                  .object({
                    Children: z
                      .array(z.any())
                      .meta({ description: 'Category children.', examples: [[]] }),
                    Id: z.int().meta({ description: 'Category ID.', examples: [1] }),
                    Link: z
                      .string()
                      .meta({
                        description: 'Link of the facet.',
                        examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                      }),
                    LinkEncoded: z
                      .string()
                      .meta({
                        description: 'Encoded link of the facet.',
                        examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                      }),
                    Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['c'] }),
                    Name: z
                      .string()
                      .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
                    Position: z
                      .int()
                      .nullable()
                      .meta({ description: 'Position of the facet.', examples: [1] }),
                    Quantity: z
                      .int()
                      .meta({ description: 'Quantity of the facets.', examples: [4] }),
                    Value: z
                      .string()
                      .meta({
                        description: 'Value of the facet.',
                        examples: ['Beers-Beers-Mesmo'],
                      }),
                  })
                  .meta({
                    examples: [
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
              )
              .meta({
                description: 'Category children.',
                examples: [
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
            Id: z.int().meta({ description: 'Category ID.', examples: [1] }),
            Link: z
              .string()
              .meta({
                description: 'Link of the facet.',
                examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
            LinkEncoded: z
              .string()
              .meta({
                description: 'Encoded link of the facet.',
                examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
            Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['c'] }),
            Name: z
              .string()
              .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
            Position: z
              .int()
              .nullable()
              .meta({ description: 'Position of the facet.', examples: [1] }),
            Quantity: z.int().meta({ description: 'Quantity of the facets.', examples: [4] }),
            Value: z
              .string()
              .meta({ description: 'Value of the facet.', examples: ['Beers-Beers-Mesmo'] }),
          })
          .meta({
            examples: [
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
      )
      .meta({
        description: 'Array of the category tree.',
        examples: [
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
    Departments: z
      .array(
        z
          .object({
            Link: z
              .string()
              .meta({
                description: 'Link of the facet.',
                examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
            LinkEncoded: z
              .string()
              .meta({
                description: 'Encoded link of the facet.',
                examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
              }),
            Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['c'] }),
            Name: z
              .string()
              .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
            Position: z
              .int()
              .nullable()
              .meta({ description: 'Position of the facets.', examples: [1] }),
            Quantity: z.int().meta({ description: 'Quantity of facets.', examples: [2] }),
            Value: z
              .string()
              .meta({ description: 'Value of the facet.', examples: ['Beers-Beers-Mesmo'] }),
          })
          .meta({
            examples: [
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
      )
      .meta({
        description: 'Array of general information about the categories.',
        examples: [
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
    PriceRanges: z
      .array(z.any())
      .meta({ description: 'Array with general information of the price ranges.', examples: [[]] }),
    SpecificationFilters: z
      .object({})
      .meta({ description: 'Object with general information of specifications.', examples: [{}] }),
    Summary: z
      .object({
        Brands: z
          .object({
            DisplayedItems: z
              .int()
              .meta({ description: 'Quantity of displayed items.', examples: [10] }),
            TotalItems: z.int().meta({ description: 'Quantity of total items.', examples: [10] }),
          })
          .meta({
            description: "Brands' quantity of displayed and total items.",
            examples: [{ DisplayedItems: 10, TotalItems: 10 }],
          }),
        CategoriesTrees: z
          .object({
            DisplayedItems: z
              .int()
              .meta({ description: 'Quantity of displayed items.', examples: [13] }),
            TotalItems: z.int().meta({ description: 'Quantity of total items.', examples: [13] }),
          })
          .meta({
            description: "Category tree's quantity of displayed and total items.",
            examples: [{ DisplayedItems: 13, TotalItems: 13 }],
          }),
        Departments: z
          .object({
            DisplayedItems: z
              .int()
              .meta({ description: 'Quantity of displayed items.', examples: [8] }),
            TotalItems: z.int().meta({ description: 'Quantity of total items.', examples: [8] }),
          })
          .meta({
            description: "Departments' quantity of displayed and total items.",
            examples: [{ DisplayedItems: 8, TotalItems: 8 }],
          }),
        PriceRanges: z
          .object({
            DisplayedItems: z
              .int()
              .meta({ description: 'Quantity of displayed items.', examples: [0] }),
            TotalItems: z.int().meta({ description: 'Quantity of total items.', examples: [0] }),
          })
          .meta({
            description: "Price ranges' quantity of displayed and total items.",
            examples: [{ DisplayedItems: 0, TotalItems: 0 }],
          }),
        SpecificationFilters: z
          .object({})
          .meta({
            description: "Specification filters' quantity of displayed and total items.",
            examples: [{}],
          }),
      })
      .meta({
        description: 'Summary of the facets.',
        examples: [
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
})

export const getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdHandler = defineHandler(
  {
    param: z.object({
      productId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
  },
)

export const getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdHandler = defineHandler({
  param: z.object({
    productId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdHandler =
  defineHandler({
    param: z.object({ productId: z.string().meta({ examples: ['1'] }) }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.array(
      z
        .looseObject({
          allSpecifications: z
            .array(
              z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
            )
            .meta({
              description: "Array of the product's specifications.",
              examples: [['Percentuals', 'Percentual']],
            }),
          allSpecificationsGroups: z
            .array(
              z
                .string()
                .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
            )
            .meta({
              description: "Array of the product's specifications groups.",
              examples: [['Total', 'Teste da Api2']],
            }),
          brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
          brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
          brandImageUrl: z
            .string()
            .meta({
              description: "Product's brand image URL.",
              examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
            }),
          categories: z
            .array(z.any())
            .meta({
              description: "Array of the product's categories URLs.",
              examples: [['/Beers Beers Mesmo/']],
            }),
          categoriesIds: z
            .array(z.any())
            .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
          categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
          clusterHighlights: z
            .object({})
            .meta({
              description: 'Cluster highlight ID and name.',
              examples: [{ '138': 'teste2' }],
            }),
          description: z
            .string()
            .nullable()
            .meta({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              examples: ['Description example'],
            }),
          items: z
            .array(
              z
                .object({
                  Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                  complementName: z
                    .string()
                    .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                  ean: z
                    .string()
                    .meta({
                      description:
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      examples: ['12345567'],
                    }),
                  estimatedDateArrival: z
                    .string()
                    .nullable()
                    .meta({ description: 'Estimated date arrival.', examples: [''] }),
                  images: z
                    .array(
                      z
                        .object({
                          imageId: z
                            .string()
                            .meta({ description: 'Image ID.', examples: ['155489'] }),
                          imageLabel: z
                            .string()
                            .meta({ description: 'Image label.', examples: ['Label test'] }),
                          imageLastModified: z
                            .string()
                            .meta({
                              description: 'Date and time of the last update of the image.',
                              examples: ['2020-10-07T12:49:27.5800000Z'],
                            }),
                          imageTag: z
                            .string()
                            .meta({
                              description: 'Image tag.',
                              examples: [
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              ],
                            }),
                          imageText: z
                            .string()
                            .nullable()
                            .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                          imageUrl: z
                            .string()
                            .meta({
                              description: 'Image URL.',
                              examples: [
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              ],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of information about the SKU image.',
                      examples: [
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
                  isKit: z
                    .boolean()
                    .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                  itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                  kitItems: z
                    .array(
                      z
                        .object({
                          amount: z
                            .int()
                            .meta({
                              description: 'Amount of the SKU component in the kit.',
                              examples: [6],
                            }),
                          itemId: z
                            .string()
                            .meta({
                              description: 'SKU kit component ID.',
                              examples: ['310118466'],
                            }),
                        })
                        .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                    )
                    .meta({
                      description: 'Array with information of SKUs components from a Kit.',
                      examples: [[{ amount: 6, itemId: '310118466' }]],
                    }),
                  measurementUnit: z
                    .string()
                    .meta({
                      description:
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      examples: ['un'],
                    }),
                  modalType: z
                    .string()
                    .nullable()
                    .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                  name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                  nameComplete: z
                    .string()
                    .meta({
                      description: 'SKU complete name.',
                      examples: ['Kit de Hoegaarden Kit com 6'],
                    }),
                  referenceId: z
                    .array(
                      z
                        .object({
                          Key: z
                            .string()
                            .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                          Value: z
                            .string()
                            .meta({
                              description:
                                'Unique reference code used internally for organizational purposes.',
                              examples: ['000806'],
                            }),
                        })
                        .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                    )
                    .meta({
                      description: 'Reference code ID.',
                      examples: [[{ Key: 'RefId', Value: '000806' }]],
                    }),
                  sellers: z
                    .array(
                      z
                        .object({
                          addToCartLink: z
                            .string()
                            .meta({
                              description: 'URL to add the product to the cart.',
                              examples: [
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              ],
                            }),
                          commertialOffer: z
                            .object({
                              AvailableQuantity: z
                                .int()
                                .meta({
                                  description: 'Use the `IsAvailable` field instead.',
                                  examples: [16],
                                }),
                              BuyTogether: z
                                .array(z.any())
                                .meta({
                                  description:
                                    'Array of other products that can be bought together with the product in question.',
                                  examples: [[]],
                                }),
                              CacheVersionUsedToCallCheckout: z
                                .string()
                                .meta({
                                  description: 'Cache version used to call checkout.',
                                  examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                }),
                              DeliverySlaSamples: z
                                .array(
                                  z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [null] }),
                                    })
                                    .meta({
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    }),
                                )
                                .meta({
                                  description: 'Delivery SLA samples.',
                                  examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                }),
                              DeliverySlaSamplesPerRegion: z
                                .object({
                                  '0': z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [''] }),
                                    })
                                    .meta({
                                      description: 'Delivery SLA ID.',
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Delivery SLA samples per region.',
                                  examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                                }),
                              DiscountHighLight: z
                                .array(z.any())
                                .meta({ description: 'Discount hightlight.', examples: [[]] }),
                              GetInfoErrorMessage: z
                                .string()
                                .nullable()
                                .meta({ description: 'Get info error message.', examples: [null] }),
                              GiftSkuIds: z
                                .array(z.any())
                                .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                              Installments: z
                                .array(
                                  z
                                    .object({
                                      InterestRate: z
                                        .number()
                                        .meta({
                                          description: 'Interest rate of the installment.',
                                          examples: [0],
                                        }),
                                      Name: z
                                        .string()
                                        .meta({
                                          description: 'Name of the installment.',
                                          examples: ['Visa à vista'],
                                        }),
                                      NumberOfInstallments: z
                                        .int()
                                        .meta({
                                          description: 'Number of the installment.',
                                          examples: [1],
                                        }),
                                      PaymentSystemGroupName: z
                                        .string()
                                        .meta({
                                          description:
                                            'Payment system group name of the installment.',
                                          examples: ['creditCardPaymentGroup'],
                                        }),
                                      PaymentSystemName: z
                                        .string()
                                        .meta({
                                          description: 'Payment system name of the installment.',
                                          examples: ['Visa'],
                                        }),
                                      TotalValuePlusInterestRate: z
                                        .number()
                                        .meta({
                                          description:
                                            'Total value plus interest rate of the installment.',
                                          examples: [42],
                                        }),
                                      Value: z
                                        .number()
                                        .meta({
                                          description: 'Value of the installment.',
                                          examples: [42],
                                        }),
                                    })
                                    .meta({
                                      examples: [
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
                                )
                                .meta({
                                  description: 'Installments options.',
                                  examples: [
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
                              IsAvailable: z
                                .boolean()
                                .meta({
                                  description: 'If the product is available or not.',
                                  examples: [true],
                                }),
                              ItemMetadataAttachment: z
                                .array(z.any())
                                .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                              ListPrice: z
                                .number()
                                .meta({
                                  description: 'List price of the product.',
                                  examples: [42],
                                }),
                              PaymentOptions: z
                                .object({
                                  availableAccounts: z
                                    .array(z.any())
                                    .meta({ description: 'Available accounts.', examples: [[]] }),
                                  availableTokens: z
                                    .array(z.any())
                                    .meta({ description: 'Available tokens.', examples: [[]] }),
                                  giftCardMessages: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                  giftCards: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCards.', examples: [[]] }),
                                  installmentOptions: z
                                    .array(
                                      z
                                        .object({
                                          bin: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Bin.', examples: [null] }),
                                          installments: z
                                            .array(
                                              z
                                                .object({
                                                  count: z
                                                    .int()
                                                    .meta({ description: 'Count.', examples: [1] }),
                                                  hasInterestRate: z
                                                    .boolean()
                                                    .meta({
                                                      description: 'Has interest rate.',
                                                      examples: [false],
                                                    }),
                                                  interestRate: z
                                                    .int()
                                                    .meta({
                                                      description: 'Interest rate.',
                                                      examples: [0],
                                                    }),
                                                  sellerMerchantInstallments: z
                                                    .array(
                                                      z
                                                        .object({
                                                          count: z
                                                            .int()
                                                            .meta({
                                                              description: 'Count.',
                                                              examples: [1],
                                                            }),
                                                          hasInterestRate: z
                                                            .boolean()
                                                            .meta({
                                                              description: 'Has interest rate.',
                                                              examples: [false],
                                                            }),
                                                          id: z
                                                            .string()
                                                            .meta({
                                                              description: 'ID.',
                                                              examples: ['MERCH'],
                                                            }),
                                                          interestRate: z
                                                            .int()
                                                            .meta({
                                                              description: 'Interest rate.',
                                                              examples: [0],
                                                            }),
                                                          total: z
                                                            .int()
                                                            .meta({
                                                              description: 'Total.',
                                                              examples: [4200],
                                                            }),
                                                          value: z
                                                            .int()
                                                            .meta({
                                                              description: 'Value.',
                                                              examples: [4200],
                                                            }),
                                                        })
                                                        .meta({
                                                          examples: [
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
                                                    )
                                                    .meta({
                                                      description: 'Seller merchant installments.',
                                                      examples: [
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
                                                  total: z
                                                    .int()
                                                    .meta({
                                                      description: 'Total.',
                                                      examples: [4200],
                                                    }),
                                                  value: z
                                                    .int()
                                                    .meta({
                                                      description: 'Value.',
                                                      examples: [4200],
                                                    }),
                                                })
                                                .meta({
                                                  examples: [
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
                                            )
                                            .meta({
                                              description: 'Installments.',
                                              examples: [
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
                                          paymentGroupName: z
                                            .string()
                                            .meta({
                                              description: 'Payment group name.',
                                              examples: ['creditCardPaymentGroup'],
                                            }),
                                          paymentName: z
                                            .string()
                                            .meta({
                                              description: 'Payment name.',
                                              examples: ['Visa'],
                                            }),
                                          paymentSystem: z
                                            .string()
                                            .meta({
                                              description: 'Payment system.',
                                              examples: ['2'],
                                            }),
                                          value: z
                                            .int()
                                            .meta({ description: 'Value.', examples: [4200] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'installment options.',
                                      examples: [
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
                                  paymentSystems: z
                                    .array(
                                      z
                                        .object({
                                          availablePayments: z
                                            .string()
                                            .nullable()
                                            .meta({
                                              description: 'Available payments.',
                                              examples: [''],
                                            }),
                                          description: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Description.', examples: [''] }),
                                          dueDate: z
                                            .string()
                                            .meta({
                                              description: 'Due date.',
                                              examples: ['2021-07-01T18:43:00.0264384Z'],
                                            }),
                                          groupName: z
                                            .string()
                                            .meta({
                                              description: 'Group name.',
                                              examples: ['promissoryPaymentGroup'],
                                            }),
                                          id: z.int().meta({ description: 'ID.', examples: [17] }),
                                          isCustom: z
                                            .boolean()
                                            .meta({
                                              description: 'If is custom or not.',
                                              examples: [false],
                                            }),
                                          name: z
                                            .string()
                                            .meta({
                                              description: 'Name.',
                                              examples: ['Promissory'],
                                            }),
                                          requiresAuthentication: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires authentication.',
                                              examples: [false],
                                            }),
                                          requiresDocument: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires document or not.',
                                              examples: [false],
                                            }),
                                          stringId: z
                                            .string()
                                            .meta({ description: 'String ID.', examples: ['17'] }),
                                          template: z
                                            .string()
                                            .meta({
                                              description: 'Template.',
                                              examples: ['promissoryPaymentGroup-template'],
                                            }),
                                          validator: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Validator.', examples: [''] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'Payment systems.',
                                      examples: [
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
                                  payments: z
                                    .array(z.any())
                                    .meta({ description: 'Payments.', examples: [[]] }),
                                })
                                .meta({
                                  description: 'Payment options.',
                                  examples: [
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
                              Price: z
                                .number()
                                .meta({ description: 'Price of the product.', examples: [42] }),
                              PriceValidUntil: z
                                .string()
                                .meta({
                                  description: 'Price of the product valid until a certain date.',
                                  examples: ['4000-01-01T03:00:00Z'],
                                }),
                              PriceWithoutDiscount: z
                                .number()
                                .meta({
                                  description: 'Price of the product without discount.',
                                  examples: [42],
                                }),
                              RewardValue: z
                                .number()
                                .meta({
                                  description: 'Reward value of the product.',
                                  examples: [0],
                                }),
                              SaleChannel: z
                                .int()
                                .meta({
                                  description: 'Trade policy which the product is contained.',
                                  examples: [0],
                                }),
                              Tax: z
                                .number()
                                .meta({ description: 'Tax of the product.', examples: [0] }),
                              Teasers: z
                                .array(z.any())
                                .meta({ description: 'Teasers.', examples: [[]] }),
                            })
                            .meta({
                              description: 'AKA Commertial Condition.',
                              examples: [
                                {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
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
                          sellerDefault: z
                            .boolean()
                            .meta({
                              description: 'If the seller is default or not.',
                              examples: [true],
                            }),
                          sellerId: z
                            .string()
                            .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                          sellerName: z
                            .string()
                            .meta({
                              description: 'SKU seller name.',
                              examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of SKU sellers.',
                      examples: [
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
                  unitMultiplier: z
                    .number()
                    .meta({
                      description:
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      examples: [1],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'Array containing the product SKU general information.',
              examples: [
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
          link: z
            .string()
            .meta({
              description: 'Product URL.',
              examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
            }),
          linkText: z
            .string()
            .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
          metaTagDescription: z
            .string()
            .meta({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              examples: ['Category for Beers'],
            }),
          productClusters: z
            .object({})
            .meta({
              description: "Product clusters' IDs and names.",
              examples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
          productId: z
            .string()
            .meta({ description: 'Product unique identifier.', examples: ['35'] }),
          productName: z
            .string()
            .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
          productReference: z
            .string()
            .meta({ description: 'Product reference.', examples: ['000806'] }),
          productReferenceCode: z
            .int()
            .nullable()
            .meta({ description: 'Product reference ID.', examples: [1234] }),
          productTitle: z
            .string()
            .meta({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              examples: ['Kit 6 cerveja Hoegaarden'],
            }),
          releaseDate: z
            .string()
            .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
          searchableClusters: z
            .object({})
            .meta({
              description: 'Searchable clusters IDs and names',
              examples: [{ '138': 'teste2' }],
            }),
        })
        .refine((val) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in val),
        ),
    ),
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdHandler =
  defineHandler({
    param: z.object({ productId: z.string().meta({ examples: ['1'] }) }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.array(
      z
        .looseObject({
          allSpecifications: z
            .array(
              z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
            )
            .meta({
              description: "Array of the product's specifications.",
              examples: [['Percentuals', 'Percentual']],
            }),
          allSpecificationsGroups: z
            .array(
              z
                .string()
                .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
            )
            .meta({
              description: "Array of the product's specifications groups.",
              examples: [['Total', 'Teste da Api2']],
            }),
          brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
          brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
          brandImageUrl: z
            .string()
            .meta({
              description: "Product's brand image URL.",
              examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
            }),
          categories: z
            .array(z.any())
            .meta({
              description: "Array of the product's categories URLs.",
              examples: [['/Beers Beers Mesmo/']],
            }),
          categoriesIds: z
            .array(z.any())
            .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
          categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
          clusterHighlights: z
            .object({})
            .meta({
              description: 'Cluster highlight ID and name.',
              examples: [{ '138': 'teste2' }],
            }),
          description: z
            .string()
            .nullable()
            .meta({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              examples: ['Description example'],
            }),
          items: z
            .array(
              z
                .object({
                  Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                  complementName: z
                    .string()
                    .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                  ean: z
                    .string()
                    .meta({
                      description:
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      examples: ['12345567'],
                    }),
                  estimatedDateArrival: z
                    .string()
                    .nullable()
                    .meta({ description: 'Estimated date arrival.', examples: [''] }),
                  images: z
                    .array(
                      z
                        .object({
                          imageId: z
                            .string()
                            .meta({ description: 'Image ID.', examples: ['155489'] }),
                          imageLabel: z
                            .string()
                            .meta({ description: 'Image label.', examples: ['Label test'] }),
                          imageLastModified: z
                            .string()
                            .meta({
                              description: 'Date and time of the last update of the image.',
                              examples: ['2020-10-07T12:49:27.5800000Z'],
                            }),
                          imageTag: z
                            .string()
                            .meta({
                              description: 'Image tag.',
                              examples: [
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              ],
                            }),
                          imageText: z
                            .string()
                            .nullable()
                            .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                          imageUrl: z
                            .string()
                            .meta({
                              description: 'Image URL.',
                              examples: [
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              ],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of information about the SKU image.',
                      examples: [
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
                  isKit: z
                    .boolean()
                    .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                  itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                  kitItems: z
                    .array(
                      z
                        .object({
                          amount: z
                            .int()
                            .meta({
                              description: 'Amount of the SKU component in the kit.',
                              examples: [6],
                            }),
                          itemId: z
                            .string()
                            .meta({
                              description: 'SKU kit component ID.',
                              examples: ['310118466'],
                            }),
                        })
                        .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                    )
                    .meta({
                      description: 'Array with information of SKUs components from a Kit.',
                      examples: [[{ amount: 6, itemId: '310118466' }]],
                    }),
                  measurementUnit: z
                    .string()
                    .meta({
                      description:
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      examples: ['un'],
                    }),
                  modalType: z
                    .string()
                    .nullable()
                    .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                  name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                  nameComplete: z
                    .string()
                    .meta({
                      description: 'SKU complete name.',
                      examples: ['Kit de Hoegaarden Kit com 6'],
                    }),
                  referenceId: z
                    .array(
                      z
                        .object({
                          Key: z
                            .string()
                            .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                          Value: z
                            .string()
                            .meta({
                              description:
                                'Unique reference code used internally for organizational purposes.',
                              examples: ['000806'],
                            }),
                        })
                        .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                    )
                    .meta({
                      description: 'Reference code ID.',
                      examples: [[{ Key: 'RefId', Value: '000806' }]],
                    }),
                  sellers: z
                    .array(
                      z
                        .object({
                          addToCartLink: z
                            .string()
                            .meta({
                              description: 'URL to add the product to the cart.',
                              examples: [
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              ],
                            }),
                          commertialOffer: z
                            .object({
                              AvailableQuantity: z
                                .int()
                                .meta({
                                  description: 'Use the `IsAvailable` field instead.',
                                  examples: [16],
                                }),
                              BuyTogether: z
                                .array(z.any())
                                .meta({
                                  description:
                                    'Array of other products that can be bought together with the product in question.',
                                  examples: [[]],
                                }),
                              CacheVersionUsedToCallCheckout: z
                                .string()
                                .meta({
                                  description: 'Cache version used to call checkout.',
                                  examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                }),
                              DeliverySlaSamples: z
                                .array(
                                  z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [null] }),
                                    })
                                    .meta({
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    }),
                                )
                                .meta({
                                  description: 'Delivery SLA samples.',
                                  examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                }),
                              DeliverySlaSamplesPerRegion: z
                                .object({
                                  '0': z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [''] }),
                                    })
                                    .meta({
                                      description: 'Delivery SLA ID.',
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Delivery SLA samples per region.',
                                  examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                                }),
                              DiscountHighLight: z
                                .array(z.any())
                                .meta({ description: 'Discount hightlight.', examples: [[]] }),
                              GetInfoErrorMessage: z
                                .string()
                                .nullable()
                                .meta({ description: 'Get info error message.', examples: [null] }),
                              GiftSkuIds: z
                                .array(z.any())
                                .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                              Installments: z
                                .array(
                                  z
                                    .object({
                                      InterestRate: z
                                        .number()
                                        .meta({
                                          description: 'Interest rate of the installment.',
                                          examples: [0],
                                        }),
                                      Name: z
                                        .string()
                                        .meta({
                                          description: 'Name of the installment.',
                                          examples: ['Visa à vista'],
                                        }),
                                      NumberOfInstallments: z
                                        .int()
                                        .meta({
                                          description: 'Number of the installment.',
                                          examples: [1],
                                        }),
                                      PaymentSystemGroupName: z
                                        .string()
                                        .meta({
                                          description:
                                            'Payment system group name of the installment.',
                                          examples: ['creditCardPaymentGroup'],
                                        }),
                                      PaymentSystemName: z
                                        .string()
                                        .meta({
                                          description: 'Payment system name of the installment.',
                                          examples: ['Visa'],
                                        }),
                                      TotalValuePlusInterestRate: z
                                        .number()
                                        .meta({
                                          description:
                                            'Total value plus interest rate of the installment.',
                                          examples: [42],
                                        }),
                                      Value: z
                                        .number()
                                        .meta({
                                          description: 'Value of the installment.',
                                          examples: [42],
                                        }),
                                    })
                                    .meta({
                                      examples: [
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
                                )
                                .meta({
                                  description: 'Installments options.',
                                  examples: [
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
                              IsAvailable: z
                                .boolean()
                                .meta({
                                  description: 'If the product is available or not.',
                                  examples: [true],
                                }),
                              ItemMetadataAttachment: z
                                .array(z.any())
                                .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                              ListPrice: z
                                .number()
                                .meta({
                                  description: 'List price of the product.',
                                  examples: [42],
                                }),
                              PaymentOptions: z
                                .object({
                                  availableAccounts: z
                                    .array(z.any())
                                    .meta({ description: 'Available accounts.', examples: [[]] }),
                                  availableTokens: z
                                    .array(z.any())
                                    .meta({ description: 'Available tokens.', examples: [[]] }),
                                  giftCardMessages: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                  giftCards: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCards.', examples: [[]] }),
                                  installmentOptions: z
                                    .array(
                                      z
                                        .object({
                                          bin: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Bin.', examples: [null] }),
                                          installments: z
                                            .array(
                                              z
                                                .object({
                                                  count: z
                                                    .int()
                                                    .meta({ description: 'Count.', examples: [1] }),
                                                  hasInterestRate: z
                                                    .boolean()
                                                    .meta({
                                                      description: 'Has interest rate.',
                                                      examples: [false],
                                                    }),
                                                  interestRate: z
                                                    .int()
                                                    .meta({
                                                      description: 'Interest rate.',
                                                      examples: [0],
                                                    }),
                                                  sellerMerchantInstallments: z
                                                    .array(
                                                      z
                                                        .object({
                                                          count: z
                                                            .int()
                                                            .meta({
                                                              description: 'Count.',
                                                              examples: [1],
                                                            }),
                                                          hasInterestRate: z
                                                            .boolean()
                                                            .meta({
                                                              description: 'Has interest rate.',
                                                              examples: [false],
                                                            }),
                                                          id: z
                                                            .string()
                                                            .meta({
                                                              description: 'ID.',
                                                              examples: ['MERCH'],
                                                            }),
                                                          interestRate: z
                                                            .int()
                                                            .meta({
                                                              description: 'Interest rate.',
                                                              examples: [0],
                                                            }),
                                                          total: z
                                                            .int()
                                                            .meta({
                                                              description: 'Total.',
                                                              examples: [4200],
                                                            }),
                                                          value: z
                                                            .int()
                                                            .meta({
                                                              description: 'Value.',
                                                              examples: [4200],
                                                            }),
                                                        })
                                                        .meta({
                                                          examples: [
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
                                                    )
                                                    .meta({
                                                      description: 'Seller merchant installments.',
                                                      examples: [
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
                                                  total: z
                                                    .int()
                                                    .meta({
                                                      description: 'Total.',
                                                      examples: [4200],
                                                    }),
                                                  value: z
                                                    .int()
                                                    .meta({
                                                      description: 'Value.',
                                                      examples: [4200],
                                                    }),
                                                })
                                                .meta({
                                                  examples: [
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
                                            )
                                            .meta({
                                              description: 'Installments.',
                                              examples: [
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
                                          paymentGroupName: z
                                            .string()
                                            .meta({
                                              description: 'Payment group name.',
                                              examples: ['creditCardPaymentGroup'],
                                            }),
                                          paymentName: z
                                            .string()
                                            .meta({
                                              description: 'Payment name.',
                                              examples: ['Visa'],
                                            }),
                                          paymentSystem: z
                                            .string()
                                            .meta({
                                              description: 'Payment system.',
                                              examples: ['2'],
                                            }),
                                          value: z
                                            .int()
                                            .meta({ description: 'Value.', examples: [4200] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'installment options.',
                                      examples: [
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
                                  paymentSystems: z
                                    .array(
                                      z
                                        .object({
                                          availablePayments: z
                                            .string()
                                            .nullable()
                                            .meta({
                                              description: 'Available payments.',
                                              examples: [''],
                                            }),
                                          description: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Description.', examples: [''] }),
                                          dueDate: z
                                            .string()
                                            .meta({
                                              description: 'Due date.',
                                              examples: ['2021-07-01T18:43:00.0264384Z'],
                                            }),
                                          groupName: z
                                            .string()
                                            .meta({
                                              description: 'Group name.',
                                              examples: ['promissoryPaymentGroup'],
                                            }),
                                          id: z.int().meta({ description: 'ID.', examples: [17] }),
                                          isCustom: z
                                            .boolean()
                                            .meta({
                                              description: 'If is custom or not.',
                                              examples: [false],
                                            }),
                                          name: z
                                            .string()
                                            .meta({
                                              description: 'Name.',
                                              examples: ['Promissory'],
                                            }),
                                          requiresAuthentication: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires authentication.',
                                              examples: [false],
                                            }),
                                          requiresDocument: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires document or not.',
                                              examples: [false],
                                            }),
                                          stringId: z
                                            .string()
                                            .meta({ description: 'String ID.', examples: ['17'] }),
                                          template: z
                                            .string()
                                            .meta({
                                              description: 'Template.',
                                              examples: ['promissoryPaymentGroup-template'],
                                            }),
                                          validator: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Validator.', examples: [''] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'Payment systems.',
                                      examples: [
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
                                  payments: z
                                    .array(z.any())
                                    .meta({ description: 'Payments.', examples: [[]] }),
                                })
                                .meta({
                                  description: 'Payment options.',
                                  examples: [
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
                              Price: z
                                .number()
                                .meta({ description: 'Price of the product.', examples: [42] }),
                              PriceValidUntil: z
                                .string()
                                .meta({
                                  description: 'Price of the product valid until a certain date.',
                                  examples: ['4000-01-01T03:00:00Z'],
                                }),
                              PriceWithoutDiscount: z
                                .number()
                                .meta({
                                  description: 'Price of the product without discount.',
                                  examples: [42],
                                }),
                              RewardValue: z
                                .number()
                                .meta({
                                  description: 'Reward value of the product.',
                                  examples: [0],
                                }),
                              SaleChannel: z
                                .int()
                                .meta({
                                  description: 'Trade policy which the product is contained.',
                                  examples: [0],
                                }),
                              Tax: z
                                .number()
                                .meta({ description: 'Tax of the product.', examples: [0] }),
                              Teasers: z
                                .array(z.any())
                                .meta({ description: 'Teasers.', examples: [[]] }),
                            })
                            .meta({
                              description: 'AKA Commertial Condition.',
                              examples: [
                                {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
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
                          sellerDefault: z
                            .boolean()
                            .meta({
                              description: 'If the seller is default or not.',
                              examples: [true],
                            }),
                          sellerId: z
                            .string()
                            .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                          sellerName: z
                            .string()
                            .meta({
                              description: 'SKU seller name.',
                              examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of SKU sellers.',
                      examples: [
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
                  unitMultiplier: z
                    .number()
                    .meta({
                      description:
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      examples: [1],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'Array containing the product SKU general information.',
              examples: [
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
          link: z
            .string()
            .meta({
              description: 'Product URL.',
              examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
            }),
          linkText: z
            .string()
            .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
          metaTagDescription: z
            .string()
            .meta({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              examples: ['Category for Beers'],
            }),
          productClusters: z
            .object({})
            .meta({
              description: "Product clusters' IDs and names.",
              examples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
          productId: z
            .string()
            .meta({ description: 'Product unique identifier.', examples: ['35'] }),
          productName: z
            .string()
            .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
          productReference: z
            .string()
            .meta({ description: 'Product reference.', examples: ['000806'] }),
          productReferenceCode: z
            .int()
            .nullable()
            .meta({ description: 'Product reference ID.', examples: [1234] }),
          productTitle: z
            .string()
            .meta({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              examples: ['Kit 6 cerveja Hoegaarden'],
            }),
          releaseDate: z
            .string()
            .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
          searchableClusters: z
            .object({})
            .meta({
              description: 'Searchable clusters IDs and names',
              examples: [{ '138': 'teste2' }],
            }),
        })
        .refine((val) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in val),
        ),
    ),
  })

export const getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdHandler =
  defineHandler({
    param: z.object({
      productId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
    header: z.object({
      accept: z.string().meta({ examples: ['application/json'] }),
      'content-type': z.string().meta({ examples: ['application/json'] }),
    }),
    response: z.array(
      z
        .looseObject({
          allSpecifications: z
            .array(
              z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
            )
            .meta({
              description: "Array of the product's specifications.",
              examples: [['Percentuals', 'Percentual']],
            }),
          allSpecificationsGroups: z
            .array(
              z
                .string()
                .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
            )
            .meta({
              description: "Array of the product's specifications groups.",
              examples: [['Total', 'Teste da Api2']],
            }),
          brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
          brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
          brandImageUrl: z
            .string()
            .meta({
              description: "Product's brand image URL.",
              examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
            }),
          categories: z
            .array(z.any())
            .meta({
              description: "Array of the product's categories URLs.",
              examples: [['/Beers Beers Mesmo/']],
            }),
          categoriesIds: z
            .array(z.any())
            .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
          categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
          clusterHighlights: z
            .object({})
            .meta({
              description: 'Cluster highlight ID and name.',
              examples: [{ '138': 'teste2' }],
            }),
          description: z
            .string()
            .nullable()
            .meta({
              description:
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              examples: ['Description example'],
            }),
          items: z
            .array(
              z
                .object({
                  Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                  complementName: z
                    .string()
                    .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                  ean: z
                    .string()
                    .meta({
                      description:
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      examples: ['12345567'],
                    }),
                  estimatedDateArrival: z
                    .string()
                    .nullable()
                    .meta({ description: 'Estimated date arrival.', examples: [''] }),
                  images: z
                    .array(
                      z
                        .object({
                          imageId: z
                            .string()
                            .meta({ description: 'Image ID.', examples: ['155489'] }),
                          imageLabel: z
                            .string()
                            .meta({ description: 'Image label.', examples: ['Label test'] }),
                          imageLastModified: z
                            .string()
                            .meta({
                              description: 'Date and time of the last update of the image.',
                              examples: ['2020-10-07T12:49:27.5800000Z'],
                            }),
                          imageTag: z
                            .string()
                            .meta({
                              description: 'Image tag.',
                              examples: [
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              ],
                            }),
                          imageText: z
                            .string()
                            .nullable()
                            .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                          imageUrl: z
                            .string()
                            .meta({
                              description: 'Image URL.',
                              examples: [
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              ],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of information about the SKU image.',
                      examples: [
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
                  isKit: z
                    .boolean()
                    .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                  itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                  kitItems: z
                    .array(
                      z
                        .object({
                          amount: z
                            .int()
                            .meta({
                              description: 'Amount of the SKU component in the kit.',
                              examples: [6],
                            }),
                          itemId: z
                            .string()
                            .meta({
                              description: 'SKU kit component ID.',
                              examples: ['310118466'],
                            }),
                        })
                        .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                    )
                    .meta({
                      description: 'Array with information of SKUs components from a Kit.',
                      examples: [[{ amount: 6, itemId: '310118466' }]],
                    }),
                  measurementUnit: z
                    .string()
                    .meta({
                      description:
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      examples: ['un'],
                    }),
                  modalType: z
                    .string()
                    .nullable()
                    .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                  name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                  nameComplete: z
                    .string()
                    .meta({
                      description: 'SKU complete name.',
                      examples: ['Kit de Hoegaarden Kit com 6'],
                    }),
                  referenceId: z
                    .array(
                      z
                        .object({
                          Key: z
                            .string()
                            .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                          Value: z
                            .string()
                            .meta({
                              description:
                                'Unique reference code used internally for organizational purposes.',
                              examples: ['000806'],
                            }),
                        })
                        .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                    )
                    .meta({
                      description: 'Reference code ID.',
                      examples: [[{ Key: 'RefId', Value: '000806' }]],
                    }),
                  sellers: z
                    .array(
                      z
                        .object({
                          addToCartLink: z
                            .string()
                            .meta({
                              description: 'URL to add the product to the cart.',
                              examples: [
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              ],
                            }),
                          commertialOffer: z
                            .object({
                              AvailableQuantity: z
                                .int()
                                .meta({
                                  description: 'Use the `IsAvailable` field instead.',
                                  examples: [16],
                                }),
                              BuyTogether: z
                                .array(z.any())
                                .meta({
                                  description:
                                    'Array of other products that can be bought together with the product in question.',
                                  examples: [[]],
                                }),
                              CacheVersionUsedToCallCheckout: z
                                .string()
                                .meta({
                                  description: 'Cache version used to call checkout.',
                                  examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                }),
                              DeliverySlaSamples: z
                                .array(
                                  z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [null] }),
                                    })
                                    .meta({
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    }),
                                )
                                .meta({
                                  description: 'Delivery SLA samples.',
                                  examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                }),
                              DeliverySlaSamplesPerRegion: z
                                .object({
                                  '0': z
                                    .object({
                                      DeliverySlaPerTypes: z
                                        .array(z.any())
                                        .meta({
                                          description: 'Delivery SLA per types.',
                                          examples: [[]],
                                        }),
                                      Region: z
                                        .string()
                                        .nullable()
                                        .meta({ description: 'Region.', examples: [''] }),
                                    })
                                    .meta({
                                      description: 'Delivery SLA ID.',
                                      examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Delivery SLA samples per region.',
                                  examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                                }),
                              DiscountHighLight: z
                                .array(z.any())
                                .meta({ description: 'Discount hightlight.', examples: [[]] }),
                              GetInfoErrorMessage: z
                                .string()
                                .nullable()
                                .meta({ description: 'Get info error message.', examples: [null] }),
                              GiftSkuIds: z
                                .array(z.any())
                                .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                              Installments: z
                                .array(
                                  z
                                    .object({
                                      InterestRate: z
                                        .number()
                                        .meta({
                                          description: 'Interest rate of the installment.',
                                          examples: [0],
                                        }),
                                      Name: z
                                        .string()
                                        .meta({
                                          description: 'Name of the installment.',
                                          examples: ['Visa à vista'],
                                        }),
                                      NumberOfInstallments: z
                                        .int()
                                        .meta({
                                          description: 'Number of the installment.',
                                          examples: [1],
                                        }),
                                      PaymentSystemGroupName: z
                                        .string()
                                        .meta({
                                          description:
                                            'Payment system group name of the installment.',
                                          examples: ['creditCardPaymentGroup'],
                                        }),
                                      PaymentSystemName: z
                                        .string()
                                        .meta({
                                          description: 'Payment system name of the installment.',
                                          examples: ['Visa'],
                                        }),
                                      TotalValuePlusInterestRate: z
                                        .number()
                                        .meta({
                                          description:
                                            'Total value plus interest rate of the installment.',
                                          examples: [42],
                                        }),
                                      Value: z
                                        .number()
                                        .meta({
                                          description: 'Value of the installment.',
                                          examples: [42],
                                        }),
                                    })
                                    .meta({
                                      examples: [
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
                                )
                                .meta({
                                  description: 'Installments options.',
                                  examples: [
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
                              IsAvailable: z
                                .boolean()
                                .meta({
                                  description: 'If the product is available or not.',
                                  examples: [true],
                                }),
                              ItemMetadataAttachment: z
                                .array(z.any())
                                .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                              ListPrice: z
                                .number()
                                .meta({
                                  description: 'List price of the product.',
                                  examples: [42],
                                }),
                              PaymentOptions: z
                                .object({
                                  availableAccounts: z
                                    .array(z.any())
                                    .meta({ description: 'Available accounts.', examples: [[]] }),
                                  availableTokens: z
                                    .array(z.any())
                                    .meta({ description: 'Available tokens.', examples: [[]] }),
                                  giftCardMessages: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                  giftCards: z
                                    .array(z.any())
                                    .meta({ description: 'GiftCards.', examples: [[]] }),
                                  installmentOptions: z
                                    .array(
                                      z
                                        .object({
                                          bin: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Bin.', examples: [null] }),
                                          installments: z
                                            .array(
                                              z
                                                .object({
                                                  count: z
                                                    .int()
                                                    .meta({ description: 'Count.', examples: [1] }),
                                                  hasInterestRate: z
                                                    .boolean()
                                                    .meta({
                                                      description: 'Has interest rate.',
                                                      examples: [false],
                                                    }),
                                                  interestRate: z
                                                    .int()
                                                    .meta({
                                                      description: 'Interest rate.',
                                                      examples: [0],
                                                    }),
                                                  sellerMerchantInstallments: z
                                                    .array(
                                                      z
                                                        .object({
                                                          count: z
                                                            .int()
                                                            .meta({
                                                              description: 'Count.',
                                                              examples: [1],
                                                            }),
                                                          hasInterestRate: z
                                                            .boolean()
                                                            .meta({
                                                              description: 'Has interest rate.',
                                                              examples: [false],
                                                            }),
                                                          id: z
                                                            .string()
                                                            .meta({
                                                              description: 'ID.',
                                                              examples: ['MERCH'],
                                                            }),
                                                          interestRate: z
                                                            .int()
                                                            .meta({
                                                              description: 'Interest rate.',
                                                              examples: [0],
                                                            }),
                                                          total: z
                                                            .int()
                                                            .meta({
                                                              description: 'Total.',
                                                              examples: [4200],
                                                            }),
                                                          value: z
                                                            .int()
                                                            .meta({
                                                              description: 'Value.',
                                                              examples: [4200],
                                                            }),
                                                        })
                                                        .meta({
                                                          examples: [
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
                                                    )
                                                    .meta({
                                                      description: 'Seller merchant installments.',
                                                      examples: [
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
                                                  total: z
                                                    .int()
                                                    .meta({
                                                      description: 'Total.',
                                                      examples: [4200],
                                                    }),
                                                  value: z
                                                    .int()
                                                    .meta({
                                                      description: 'Value.',
                                                      examples: [4200],
                                                    }),
                                                })
                                                .meta({
                                                  examples: [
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
                                            )
                                            .meta({
                                              description: 'Installments.',
                                              examples: [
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
                                          paymentGroupName: z
                                            .string()
                                            .meta({
                                              description: 'Payment group name.',
                                              examples: ['creditCardPaymentGroup'],
                                            }),
                                          paymentName: z
                                            .string()
                                            .meta({
                                              description: 'Payment name.',
                                              examples: ['Visa'],
                                            }),
                                          paymentSystem: z
                                            .string()
                                            .meta({
                                              description: 'Payment system.',
                                              examples: ['2'],
                                            }),
                                          value: z
                                            .int()
                                            .meta({ description: 'Value.', examples: [4200] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'installment options.',
                                      examples: [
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
                                  paymentSystems: z
                                    .array(
                                      z
                                        .object({
                                          availablePayments: z
                                            .string()
                                            .nullable()
                                            .meta({
                                              description: 'Available payments.',
                                              examples: [''],
                                            }),
                                          description: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Description.', examples: [''] }),
                                          dueDate: z
                                            .string()
                                            .meta({
                                              description: 'Due date.',
                                              examples: ['2021-07-01T18:43:00.0264384Z'],
                                            }),
                                          groupName: z
                                            .string()
                                            .meta({
                                              description: 'Group name.',
                                              examples: ['promissoryPaymentGroup'],
                                            }),
                                          id: z.int().meta({ description: 'ID.', examples: [17] }),
                                          isCustom: z
                                            .boolean()
                                            .meta({
                                              description: 'If is custom or not.',
                                              examples: [false],
                                            }),
                                          name: z
                                            .string()
                                            .meta({
                                              description: 'Name.',
                                              examples: ['Promissory'],
                                            }),
                                          requiresAuthentication: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires authentication.',
                                              examples: [false],
                                            }),
                                          requiresDocument: z
                                            .boolean()
                                            .meta({
                                              description: 'If requires document or not.',
                                              examples: [false],
                                            }),
                                          stringId: z
                                            .string()
                                            .meta({ description: 'String ID.', examples: ['17'] }),
                                          template: z
                                            .string()
                                            .meta({
                                              description: 'Template.',
                                              examples: ['promissoryPaymentGroup-template'],
                                            }),
                                          validator: z
                                            .string()
                                            .nullable()
                                            .meta({ description: 'Validator.', examples: [''] }),
                                        })
                                        .meta({
                                          examples: [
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
                                    )
                                    .meta({
                                      description: 'Payment systems.',
                                      examples: [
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
                                  payments: z
                                    .array(z.any())
                                    .meta({ description: 'Payments.', examples: [[]] }),
                                })
                                .meta({
                                  description: 'Payment options.',
                                  examples: [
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
                              Price: z
                                .number()
                                .meta({ description: 'Price of the product.', examples: [42] }),
                              PriceValidUntil: z
                                .string()
                                .meta({
                                  description: 'Price of the product valid until a certain date.',
                                  examples: ['4000-01-01T03:00:00Z'],
                                }),
                              PriceWithoutDiscount: z
                                .number()
                                .meta({
                                  description: 'Price of the product without discount.',
                                  examples: [42],
                                }),
                              RewardValue: z
                                .number()
                                .meta({
                                  description: 'Reward value of the product.',
                                  examples: [0],
                                }),
                              SaleChannel: z
                                .int()
                                .meta({
                                  description: 'Trade policy which the product is contained.',
                                  examples: [0],
                                }),
                              Tax: z
                                .number()
                                .meta({ description: 'Tax of the product.', examples: [0] }),
                              Teasers: z
                                .array(z.any())
                                .meta({ description: 'Teasers.', examples: [[]] }),
                            })
                            .meta({
                              description: 'AKA Commertial Condition.',
                              examples: [
                                {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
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
                          sellerDefault: z
                            .boolean()
                            .meta({
                              description: 'If the seller is default or not.',
                              examples: [true],
                            }),
                          sellerId: z
                            .string()
                            .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                          sellerName: z
                            .string()
                            .meta({
                              description: 'SKU seller name.',
                              examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                            }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Array of SKU sellers.',
                      examples: [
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
                  unitMultiplier: z
                    .number()
                    .meta({
                      description:
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      examples: [1],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'Array containing the product SKU general information.',
              examples: [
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
          link: z
            .string()
            .meta({
              description: 'Product URL.',
              examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
            }),
          linkText: z
            .string()
            .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
          metaTagDescription: z
            .string()
            .meta({
              description:
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              examples: ['Category for Beers'],
            }),
          productClusters: z
            .object({})
            .meta({
              description: "Product clusters' IDs and names.",
              examples: [
                {
                  '138': 'teste2',
                  '143': 'NaoPesquisavel',
                  '146': 'colecaotestesubcategoria',
                  '161': 'merch_import_test1',
                },
              ],
            }),
          productId: z
            .string()
            .meta({ description: 'Product unique identifier.', examples: ['35'] }),
          productName: z
            .string()
            .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
          productReference: z
            .string()
            .meta({ description: 'Product reference.', examples: ['000806'] }),
          productReferenceCode: z
            .int()
            .nullable()
            .meta({ description: 'Product reference ID.', examples: [1234] }),
          productTitle: z
            .string()
            .meta({
              description:
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              examples: ['Kit 6 cerveja Hoegaarden'],
            }),
          releaseDate: z
            .string()
            .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
          searchableClusters: z
            .object({})
            .meta({
              description: 'Searchable clusters IDs and names',
              examples: [{ '138': 'teste2' }],
            }),
        })
        .refine((val) =>
          [
            'Percentuals',
            'Percentual',
            'Total',
            'Teste de Api',
            'Ale',
            'Teste da Api2',
            'Alcool',
          ].every((key) => key in val),
        ),
    ),
  })

export const getApiCatalogSystemPubProductsOffersProductIdHandler = defineHandler({
  param: z.object({ productId: z.string().meta({ examples: ['3'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z
    .array(
      z
        .object({
          EanId: z
            .string()
            .meta({
              description:
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              examples: ['272727'],
            }),
          IsActive: z
            .boolean()
            .meta({ description: 'If the SKU is active or not.', examples: [true] }),
          LastModified: z
            .string()
            .meta({
              description: 'Time that the offer was last modified.',
              examples: ['2021-07-06T19:13:45.831483'],
            }),
          MainImage: z
            .object({
              ImageId: z
                .string()
                .meta({
                  description: 'Unique identifier of the association of the Image to the SKU.',
                  examples: ['172754'],
                }),
              ImageLabel: z
                .string()
                .nullable()
                .meta({ description: 'Image Label.', examples: [''] }),
              ImagePath: z
                .string()
                .meta({
                  description: 'Image file path.',
                  examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
                }),
              ImageTag: z
                .string()
                .meta({
                  description: 'Image HTML tag.',
                  examples: [
                    '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                  ],
                }),
              ImageText: z
                .string()
                .nullable()
                .meta({ description: 'General text of the image.', examples: [''] }),
              IsMain: z
                .boolean()
                .meta({
                  description: 'If the image is the main image of the SKU or not.',
                  examples: [true],
                }),
              IsZoomSize: z
                .boolean()
                .meta({ description: 'If the image has zoom applied.', examples: [false] }),
              LastModified: z
                .string()
                .meta({
                  description: 'Time that the image was last modified.',
                  examples: ['2021-03-24T15:37:24.877'],
                }),
            })
            .meta({
              description: 'General information of the main image of the SKU.',
              examples: [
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
          Name: z.string().meta({ description: 'SKU name.', examples: ['Llf'] }),
          NameComplete: z
            .string()
            .meta({ description: 'SKU complete name.', examples: ['Cacilds Llf'] }),
          Offers: z
            .array(
              z
                .object({
                  AvailableSalesChannels: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Trade policy that the SKU in contained.',
                      examples: [''],
                    }),
                  OffersPerSalesChannel: z
                    .array(
                      z
                        .object({
                          AvailableQuantity: z
                            .int()
                            .meta({ description: 'SKU available quantity.', examples: [50] }),
                          IsAvailable: z
                            .boolean()
                            .meta({
                              description: 'If the SKU is available or not.',
                              examples: [true],
                            }),
                          ListPrice: z
                            .number()
                            .meta({ description: 'SKU list price.', examples: [200] }),
                          Price: z.number().meta({ description: 'SKU price.', examples: [200] }),
                          PriceWithoutDiscount: z
                            .number()
                            .meta({ description: 'SKU precie without discount.', examples: [200] }),
                          SaleChannel: z
                            .int()
                            .meta({ description: 'SKU trade policy.', examples: [1] }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Offers per trade policy.',
                      examples: [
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
                  SellerId: z.string().meta({ description: 'Seller ID.', examples: ['1'] }),
                  SellerSkuId: z
                    .string()
                    .meta({
                      description: 'ID of the association of the SKU with the seller.',
                      examples: ['5'],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'AKA Commertial Condition.',
              examples: [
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
          ProductId: z.string().meta({ description: 'Product ID.', examples: ['3'] }),
          RefId: z
            .string()
            .meta({
              description: 'Unique reference code used internally for organizational purposes.',
              examples: ['BIGHEROBML'],
            }),
          SkuId: z.string().meta({ description: 'SKU ID.', examples: ['5'] }),
        })
        .meta({
          examples: [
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
    )
    .meta({
      examples: [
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
})

export const getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdHandler = defineHandler({
  param: z.object({
    productId: z.string().meta({ examples: ['3'] }),
    skuId: z.string().meta({ examples: ['5'] }),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z
    .array(
      z
        .object({
          EanId: z
            .string()
            .meta({
              description:
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              examples: ['272727'],
            }),
          IsActive: z
            .boolean()
            .meta({ description: 'If the SKU is active or not.', examples: [true] }),
          LastModified: z
            .string()
            .meta({
              description: 'Time that the offer was last modified.',
              examples: ['2021-07-06T19:13:45.831483'],
            }),
          MainImage: z
            .object({
              ImageId: z
                .string()
                .meta({
                  description: 'Unique identifier of the association of the Image to the SKU.',
                  examples: ['172754'],
                }),
              ImageLabel: z
                .string()
                .nullable()
                .meta({ description: 'Image Label.', examples: [''] }),
              ImagePath: z
                .string()
                .meta({
                  description: 'Image file path.',
                  examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
                }),
              ImageTag: z
                .string()
                .meta({
                  description: 'Image HTML tag.',
                  examples: [
                    '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                  ],
                }),
              ImageText: z
                .string()
                .nullable()
                .meta({ description: 'General text of the image.', examples: [''] }),
              IsMain: z
                .boolean()
                .meta({
                  description: 'If the image is the main image of the SKU or not.',
                  examples: [true],
                }),
              IsZoomSize: z
                .boolean()
                .meta({ description: 'If the image has zoom applied.', examples: [false] }),
              LastModified: z
                .string()
                .meta({
                  description: 'Time that the image was last modified.',
                  examples: ['2021-03-24T15:37:24.877'],
                }),
            })
            .meta({
              description: 'General information of the main image of the SKU.',
              examples: [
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
          Name: z.string().meta({ description: 'SKU name.', examples: ['Llf'] }),
          NameComplete: z
            .string()
            .meta({ description: 'SKU complete name.', examples: ['Cacilds Llf'] }),
          Offers: z
            .array(
              z
                .object({
                  AvailableSalesChannels: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Trade policy that the SKU in contained.',
                      examples: [''],
                    }),
                  OffersPerSalesChannel: z
                    .array(
                      z
                        .object({
                          AvailableQuantity: z
                            .int()
                            .meta({ description: 'SKU available quantity.', examples: [50] }),
                          IsAvailable: z
                            .boolean()
                            .meta({
                              description: 'If the SKU is available or not.',
                              examples: [true],
                            }),
                          ListPrice: z
                            .number()
                            .meta({ description: 'SKU list price.', examples: [200] }),
                          Price: z.number().meta({ description: 'SKU price.', examples: [200] }),
                          PriceWithoutDiscount: z
                            .number()
                            .meta({ description: 'SKU precie without discount.', examples: [200] }),
                          SaleChannel: z
                            .int()
                            .meta({ description: 'SKU trade policy.', examples: [1] }),
                        })
                        .meta({
                          examples: [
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
                    )
                    .meta({
                      description: 'Offers per trade policy.',
                      examples: [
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
                  SellerId: z.string().meta({ description: 'Seller ID.', examples: ['1'] }),
                  SellerSkuId: z
                    .string()
                    .meta({
                      description: 'ID of the association of the SKU with the seller.',
                      examples: ['5'],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'AKA Commertial Condition.',
              examples: [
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
          ProductId: z.string().meta({ description: 'Product ID.', examples: ['3'] }),
          RefId: z
            .string()
            .meta({
              description: 'Unique reference code used internally for organizational purposes.',
              examples: ['BIGHEROBML'],
            }),
          SkuId: z.string().meta({ description: 'SKU ID.', examples: ['5'] }),
        })
        .meta({
          examples: [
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
    )
    .meta({
      examples: [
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
})

export const getApiCatalogSystemPubProductsSearchHandler = defineHandler({
  query: z.object({
    _from: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    _to: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    ft: z
      .string()
      .meta({ examples: ['television'] })
      .exactOptional(),
    fq: z
      .string()
      .meta({ examples: ['C:/1000041/1000049/'] })
      .exactOptional(),
    O: z
      .string()
      .meta({ examples: ['OrderByNameASC'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(
    z
      .looseObject({
        allSpecifications: z
          .array(
            z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
          )
          .meta({
            description: "Array of the product's specifications.",
            examples: [['Percentuals', 'Percentual']],
          }),
        allSpecificationsGroups: z
          .array(
            z
              .string()
              .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
          )
          .meta({
            description: "Array of the product's specifications groups.",
            examples: [['Total', 'Teste da Api2']],
          }),
        brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
        brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
        brandImageUrl: z
          .string()
          .meta({
            description: "Product's brand image URL.",
            examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
          }),
        categories: z
          .array(z.any())
          .meta({
            description: "Array of the product's categories URLs.",
            examples: [['/Beers Beers Mesmo/']],
          }),
        categoriesIds: z
          .array(z.any())
          .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
        categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
        clusterHighlights: z
          .object({})
          .meta({ description: 'Cluster highlight ID and name.', examples: [{ '138': 'teste2' }] }),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            examples: ['Description example'],
          }),
        items: z
          .array(
            z
              .object({
                Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                complementName: z
                  .string()
                  .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                ean: z
                  .string()
                  .meta({
                    description:
                      'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                    examples: ['12345567'],
                  }),
                estimatedDateArrival: z
                  .string()
                  .nullable()
                  .meta({ description: 'Estimated date arrival.', examples: [''] }),
                images: z
                  .array(
                    z
                      .object({
                        imageId: z
                          .string()
                          .meta({ description: 'Image ID.', examples: ['155489'] }),
                        imageLabel: z
                          .string()
                          .meta({ description: 'Image label.', examples: ['Label test'] }),
                        imageLastModified: z
                          .string()
                          .meta({
                            description: 'Date and time of the last update of the image.',
                            examples: ['2020-10-07T12:49:27.5800000Z'],
                          }),
                        imageTag: z
                          .string()
                          .meta({
                            description: 'Image tag.',
                            examples: [
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            ],
                          }),
                        imageText: z
                          .string()
                          .nullable()
                          .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                        imageUrl: z
                          .string()
                          .meta({
                            description: 'Image URL.',
                            examples: [
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            ],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of information about the SKU image.',
                    examples: [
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
                isKit: z
                  .boolean()
                  .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                kitItems: z
                  .array(
                    z
                      .object({
                        amount: z
                          .int()
                          .meta({
                            description: 'Amount of the SKU component in the kit.',
                            examples: [6],
                          }),
                        itemId: z
                          .string()
                          .meta({ description: 'SKU kit component ID.', examples: ['310118466'] }),
                      })
                      .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                  )
                  .meta({
                    description: 'Array with information of SKUs components from a Kit.',
                    examples: [[{ amount: 6, itemId: '310118466' }]],
                  }),
                measurementUnit: z
                  .string()
                  .meta({
                    description:
                      "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                    examples: ['un'],
                  }),
                modalType: z
                  .string()
                  .nullable()
                  .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                nameComplete: z
                  .string()
                  .meta({
                    description: 'SKU complete name.',
                    examples: ['Kit de Hoegaarden Kit com 6'],
                  }),
                referenceId: z
                  .array(
                    z
                      .object({
                        Key: z
                          .string()
                          .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                        Value: z
                          .string()
                          .meta({
                            description:
                              'Unique reference code used internally for organizational purposes.',
                            examples: ['000806'],
                          }),
                      })
                      .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                  )
                  .meta({
                    description: 'Reference code ID.',
                    examples: [[{ Key: 'RefId', Value: '000806' }]],
                  }),
                sellers: z
                  .array(
                    z
                      .object({
                        addToCartLink: z
                          .string()
                          .meta({
                            description: 'URL to add the product to the cart.',
                            examples: [
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            ],
                          }),
                        commertialOffer: z
                          .object({
                            AvailableQuantity: z
                              .int()
                              .meta({
                                description: 'Use the `IsAvailable` field instead.',
                                examples: [16],
                              }),
                            BuyTogether: z
                              .array(z.any())
                              .meta({
                                description:
                                  'Array of other products that can be bought together with the product in question.',
                                examples: [[]],
                              }),
                            CacheVersionUsedToCallCheckout: z
                              .string()
                              .meta({
                                description: 'Cache version used to call checkout.',
                                examples: ['95EF7E5476DF276E679167A399FE3103_'],
                              }),
                            DeliverySlaSamples: z
                              .array(
                                z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [null] }),
                                  })
                                  .meta({ examples: [{ DeliverySlaPerTypes: [], Region: null }] }),
                              )
                              .meta({
                                description: 'Delivery SLA samples.',
                                examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                              }),
                            DeliverySlaSamplesPerRegion: z
                              .object({
                                '0': z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [''] }),
                                  })
                                  .meta({
                                    description: 'Delivery SLA ID.',
                                    examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Delivery SLA samples per region.',
                                examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                              }),
                            DiscountHighLight: z
                              .array(z.any())
                              .meta({ description: 'Discount hightlight.', examples: [[]] }),
                            GetInfoErrorMessage: z
                              .string()
                              .nullable()
                              .meta({ description: 'Get info error message.', examples: [null] }),
                            GiftSkuIds: z
                              .array(z.any())
                              .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                            Installments: z
                              .array(
                                z
                                  .object({
                                    InterestRate: z
                                      .number()
                                      .meta({
                                        description: 'Interest rate of the installment.',
                                        examples: [0],
                                      }),
                                    Name: z
                                      .string()
                                      .meta({
                                        description: 'Name of the installment.',
                                        examples: ['Visa à vista'],
                                      }),
                                    NumberOfInstallments: z
                                      .int()
                                      .meta({
                                        description: 'Number of the installment.',
                                        examples: [1],
                                      }),
                                    PaymentSystemGroupName: z
                                      .string()
                                      .meta({
                                        description:
                                          'Payment system group name of the installment.',
                                        examples: ['creditCardPaymentGroup'],
                                      }),
                                    PaymentSystemName: z
                                      .string()
                                      .meta({
                                        description: 'Payment system name of the installment.',
                                        examples: ['Visa'],
                                      }),
                                    TotalValuePlusInterestRate: z
                                      .number()
                                      .meta({
                                        description:
                                          'Total value plus interest rate of the installment.',
                                        examples: [42],
                                      }),
                                    Value: z
                                      .number()
                                      .meta({
                                        description: 'Value of the installment.',
                                        examples: [42],
                                      }),
                                  })
                                  .meta({
                                    examples: [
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
                              )
                              .meta({
                                description: 'Installments options.',
                                examples: [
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
                            IsAvailable: z
                              .boolean()
                              .meta({
                                description: 'If the product is available or not.',
                                examples: [true],
                              }),
                            ItemMetadataAttachment: z
                              .array(z.any())
                              .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                            ListPrice: z
                              .number()
                              .meta({ description: 'List price of the product.', examples: [42] }),
                            PaymentOptions: z
                              .object({
                                availableAccounts: z
                                  .array(z.any())
                                  .meta({ description: 'Available accounts.', examples: [[]] }),
                                availableTokens: z
                                  .array(z.any())
                                  .meta({ description: 'Available tokens.', examples: [[]] }),
                                giftCardMessages: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                giftCards: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCards.', examples: [[]] }),
                                installmentOptions: z
                                  .array(
                                    z
                                      .object({
                                        bin: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Bin.', examples: [null] }),
                                        installments: z
                                          .array(
                                            z
                                              .object({
                                                count: z
                                                  .int()
                                                  .meta({ description: 'Count.', examples: [1] }),
                                                hasInterestRate: z
                                                  .boolean()
                                                  .meta({
                                                    description: 'Has interest rate.',
                                                    examples: [false],
                                                  }),
                                                interestRate: z
                                                  .int()
                                                  .meta({
                                                    description: 'Interest rate.',
                                                    examples: [0],
                                                  }),
                                                sellerMerchantInstallments: z
                                                  .array(
                                                    z
                                                      .object({
                                                        count: z
                                                          .int()
                                                          .meta({
                                                            description: 'Count.',
                                                            examples: [1],
                                                          }),
                                                        hasInterestRate: z
                                                          .boolean()
                                                          .meta({
                                                            description: 'Has interest rate.',
                                                            examples: [false],
                                                          }),
                                                        id: z
                                                          .string()
                                                          .meta({
                                                            description: 'ID.',
                                                            examples: ['MERCH'],
                                                          }),
                                                        interestRate: z
                                                          .int()
                                                          .meta({
                                                            description: 'Interest rate.',
                                                            examples: [0],
                                                          }),
                                                        total: z
                                                          .int()
                                                          .meta({
                                                            description: 'Total.',
                                                            examples: [4200],
                                                          }),
                                                        value: z
                                                          .int()
                                                          .meta({
                                                            description: 'Value.',
                                                            examples: [4200],
                                                          }),
                                                      })
                                                      .meta({
                                                        examples: [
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
                                                  )
                                                  .meta({
                                                    description: 'Seller merchant installments.',
                                                    examples: [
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
                                                total: z
                                                  .int()
                                                  .meta({
                                                    description: 'Total.',
                                                    examples: [4200],
                                                  }),
                                                value: z
                                                  .int()
                                                  .meta({
                                                    description: 'Value.',
                                                    examples: [4200],
                                                  }),
                                              })
                                              .meta({
                                                examples: [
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
                                          )
                                          .meta({
                                            description: 'Installments.',
                                            examples: [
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
                                        paymentGroupName: z
                                          .string()
                                          .meta({
                                            description: 'Payment group name.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        paymentName: z
                                          .string()
                                          .meta({
                                            description: 'Payment name.',
                                            examples: ['Visa'],
                                          }),
                                        paymentSystem: z
                                          .string()
                                          .meta({
                                            description: 'Payment system.',
                                            examples: ['2'],
                                          }),
                                        value: z
                                          .int()
                                          .meta({ description: 'Value.', examples: [4200] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'installment options.',
                                    examples: [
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
                                paymentSystems: z
                                  .array(
                                    z
                                      .object({
                                        availablePayments: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description: 'Available payments.',
                                            examples: [''],
                                          }),
                                        description: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Description.', examples: [''] }),
                                        dueDate: z
                                          .string()
                                          .meta({
                                            description: 'Due date.',
                                            examples: ['2021-07-01T18:43:00.0264384Z'],
                                          }),
                                        groupName: z
                                          .string()
                                          .meta({
                                            description: 'Group name.',
                                            examples: ['promissoryPaymentGroup'],
                                          }),
                                        id: z.int().meta({ description: 'ID.', examples: [17] }),
                                        isCustom: z
                                          .boolean()
                                          .meta({
                                            description: 'If is custom or not.',
                                            examples: [false],
                                          }),
                                        name: z
                                          .string()
                                          .meta({ description: 'Name.', examples: ['Promissory'] }),
                                        requiresAuthentication: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires authentication.',
                                            examples: [false],
                                          }),
                                        requiresDocument: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires document or not.',
                                            examples: [false],
                                          }),
                                        stringId: z
                                          .string()
                                          .meta({ description: 'String ID.', examples: ['17'] }),
                                        template: z
                                          .string()
                                          .meta({
                                            description: 'Template.',
                                            examples: ['promissoryPaymentGroup-template'],
                                          }),
                                        validator: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Validator.', examples: [''] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'Payment systems.',
                                    examples: [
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
                                payments: z
                                  .array(z.any())
                                  .meta({ description: 'Payments.', examples: [[]] }),
                              })
                              .meta({
                                description: 'Payment options.',
                                examples: [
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
                            Price: z
                              .number()
                              .meta({ description: 'Price of the product.', examples: [42] }),
                            PriceValidUntil: z
                              .string()
                              .meta({
                                description: 'Price of the product valid until a certain date.',
                                examples: ['4000-01-01T03:00:00Z'],
                              }),
                            PriceWithoutDiscount: z
                              .number()
                              .meta({
                                description: 'Price of the product without discount.',
                                examples: [42],
                              }),
                            RewardValue: z
                              .number()
                              .meta({ description: 'Reward value of the product.', examples: [0] }),
                            SaleChannel: z
                              .int()
                              .meta({
                                description: 'Trade policy which the product is contained.',
                                examples: [0],
                              }),
                            Tax: z
                              .number()
                              .meta({ description: 'Tax of the product.', examples: [0] }),
                            Teasers: z
                              .array(z.any())
                              .meta({ description: 'Teasers.', examples: [[]] }),
                          })
                          .meta({
                            description: 'AKA Commertial Condition.',
                            examples: [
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
                        sellerDefault: z
                          .boolean()
                          .meta({
                            description: 'If the seller is default or not.',
                            examples: [true],
                          }),
                        sellerId: z
                          .string()
                          .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                        sellerName: z
                          .string()
                          .meta({
                            description: 'SKU seller name.',
                            examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of SKU sellers.',
                    examples: [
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
                unitMultiplier: z
                  .number()
                  .meta({
                    description:
                      'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                    examples: [1],
                  }),
              })
              .meta({
                examples: [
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
          )
          .meta({
            description: 'Array containing the product SKU general information.',
            examples: [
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
        link: z
          .string()
          .meta({
            description: 'Product URL.',
            examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
          }),
        linkText: z
          .string()
          .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
        metaTagDescription: z
          .string()
          .meta({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            examples: ['Category for Beers'],
          }),
        productClusters: z
          .object({})
          .meta({
            description: "Product clusters' IDs and names.",
            examples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
        productId: z.string().meta({ description: 'Product unique identifier.', examples: ['35'] }),
        productName: z
          .string()
          .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
        productReference: z
          .string()
          .meta({ description: 'Product reference.', examples: ['000806'] }),
        productReferenceCode: z
          .int()
          .nullable()
          .meta({ description: 'Product reference ID.', examples: [1234] }),
        productTitle: z
          .string()
          .meta({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            examples: ['Kit 6 cerveja Hoegaarden'],
          }),
        releaseDate: z
          .string()
          .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
        searchableClusters: z
          .object({})
          .meta({
            description: 'Searchable clusters IDs and names',
            examples: [{ '138': 'teste2' }],
          }),
      })
      .refine((val) =>
        [
          'Percentuals',
          'Percentual',
          'Total',
          'Teste de Api',
          'Ale',
          'Teste da Api2',
          'Alcool',
        ].every((key) => key in val),
      ),
  ),
})

export const getApiCatalogSystemPubProductsSearchProductTextLinkPHandler = defineHandler({
  param: z.object({ 'product-text-link': z.string().meta({ examples: ['blue-shirt'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(
    z
      .looseObject({
        allSpecifications: z
          .array(
            z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
          )
          .meta({
            description: "Array of the product's specifications.",
            examples: [['Percentuals', 'Percentual']],
          }),
        allSpecificationsGroups: z
          .array(
            z
              .string()
              .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
          )
          .meta({
            description: "Array of the product's specifications groups.",
            examples: [['Total', 'Teste da Api2']],
          }),
        brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
        brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
        brandImageUrl: z
          .string()
          .meta({
            description: "Product's brand image URL.",
            examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
          }),
        categories: z
          .array(z.any())
          .meta({
            description: "Array of the product's categories URLs.",
            examples: [['/Beers Beers Mesmo/']],
          }),
        categoriesIds: z
          .array(z.any())
          .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
        categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
        clusterHighlights: z
          .object({})
          .meta({ description: 'Cluster highlight ID and name.', examples: [{ '138': 'teste2' }] }),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            examples: ['Description example'],
          }),
        items: z
          .array(
            z
              .object({
                Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                complementName: z
                  .string()
                  .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                ean: z
                  .string()
                  .meta({
                    description:
                      'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                    examples: ['12345567'],
                  }),
                estimatedDateArrival: z
                  .string()
                  .nullable()
                  .meta({ description: 'Estimated date arrival.', examples: [''] }),
                images: z
                  .array(
                    z
                      .object({
                        imageId: z
                          .string()
                          .meta({ description: 'Image ID.', examples: ['155489'] }),
                        imageLabel: z
                          .string()
                          .meta({ description: 'Image label.', examples: ['Label test'] }),
                        imageLastModified: z
                          .string()
                          .meta({
                            description: 'Date and time of the last update of the image.',
                            examples: ['2020-10-07T12:49:27.5800000Z'],
                          }),
                        imageTag: z
                          .string()
                          .meta({
                            description: 'Image tag.',
                            examples: [
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            ],
                          }),
                        imageText: z
                          .string()
                          .nullable()
                          .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                        imageUrl: z
                          .string()
                          .meta({
                            description: 'Image URL.',
                            examples: [
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            ],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of information about the SKU image.',
                    examples: [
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
                isKit: z
                  .boolean()
                  .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                kitItems: z
                  .array(
                    z
                      .object({
                        amount: z
                          .int()
                          .meta({
                            description: 'Amount of the SKU component in the kit.',
                            examples: [6],
                          }),
                        itemId: z
                          .string()
                          .meta({ description: 'SKU kit component ID.', examples: ['310118466'] }),
                      })
                      .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                  )
                  .meta({
                    description: 'Array with information of SKUs components from a Kit.',
                    examples: [[{ amount: 6, itemId: '310118466' }]],
                  }),
                measurementUnit: z
                  .string()
                  .meta({
                    description:
                      "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                    examples: ['un'],
                  }),
                modalType: z
                  .string()
                  .nullable()
                  .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                nameComplete: z
                  .string()
                  .meta({
                    description: 'SKU complete name.',
                    examples: ['Kit de Hoegaarden Kit com 6'],
                  }),
                referenceId: z
                  .array(
                    z
                      .object({
                        Key: z
                          .string()
                          .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                        Value: z
                          .string()
                          .meta({
                            description:
                              'Unique reference code used internally for organizational purposes.',
                            examples: ['000806'],
                          }),
                      })
                      .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                  )
                  .meta({
                    description: 'Reference code ID.',
                    examples: [[{ Key: 'RefId', Value: '000806' }]],
                  }),
                sellers: z
                  .array(
                    z
                      .object({
                        addToCartLink: z
                          .string()
                          .meta({
                            description: 'URL to add the product to the cart.',
                            examples: [
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            ],
                          }),
                        commertialOffer: z
                          .object({
                            AvailableQuantity: z
                              .int()
                              .meta({
                                description: 'Use the `IsAvailable` field instead.',
                                examples: [16],
                              }),
                            BuyTogether: z
                              .array(z.any())
                              .meta({
                                description:
                                  'Array of other products that can be bought together with the product in question.',
                                examples: [[]],
                              }),
                            CacheVersionUsedToCallCheckout: z
                              .string()
                              .meta({
                                description: 'Cache version used to call checkout.',
                                examples: ['95EF7E5476DF276E679167A399FE3103_'],
                              }),
                            DeliverySlaSamples: z
                              .array(
                                z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [null] }),
                                  })
                                  .meta({ examples: [{ DeliverySlaPerTypes: [], Region: null }] }),
                              )
                              .meta({
                                description: 'Delivery SLA samples.',
                                examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                              }),
                            DeliverySlaSamplesPerRegion: z
                              .object({
                                '0': z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [''] }),
                                  })
                                  .meta({
                                    description: 'Delivery SLA ID.',
                                    examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Delivery SLA samples per region.',
                                examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                              }),
                            DiscountHighLight: z
                              .array(z.any())
                              .meta({ description: 'Discount hightlight.', examples: [[]] }),
                            GetInfoErrorMessage: z
                              .string()
                              .nullable()
                              .meta({ description: 'Get info error message.', examples: [null] }),
                            GiftSkuIds: z
                              .array(z.any())
                              .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                            Installments: z
                              .array(
                                z
                                  .object({
                                    InterestRate: z
                                      .number()
                                      .meta({
                                        description: 'Interest rate of the installment.',
                                        examples: [0],
                                      }),
                                    Name: z
                                      .string()
                                      .meta({
                                        description: 'Name of the installment.',
                                        examples: ['Visa à vista'],
                                      }),
                                    NumberOfInstallments: z
                                      .int()
                                      .meta({
                                        description: 'Number of the installment.',
                                        examples: [1],
                                      }),
                                    PaymentSystemGroupName: z
                                      .string()
                                      .meta({
                                        description:
                                          'Payment system group name of the installment.',
                                        examples: ['creditCardPaymentGroup'],
                                      }),
                                    PaymentSystemName: z
                                      .string()
                                      .meta({
                                        description: 'Payment system name of the installment.',
                                        examples: ['Visa'],
                                      }),
                                    TotalValuePlusInterestRate: z
                                      .number()
                                      .meta({
                                        description:
                                          'Total value plus interest rate of the installment.',
                                        examples: [42],
                                      }),
                                    Value: z
                                      .number()
                                      .meta({
                                        description: 'Value of the installment.',
                                        examples: [42],
                                      }),
                                  })
                                  .meta({
                                    examples: [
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
                              )
                              .meta({
                                description: 'Installments options.',
                                examples: [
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
                            IsAvailable: z
                              .boolean()
                              .meta({
                                description: 'If the product is available or not.',
                                examples: [true],
                              }),
                            ItemMetadataAttachment: z
                              .array(z.any())
                              .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                            ListPrice: z
                              .number()
                              .meta({ description: 'List price of the product.', examples: [42] }),
                            PaymentOptions: z
                              .object({
                                availableAccounts: z
                                  .array(z.any())
                                  .meta({ description: 'Available accounts.', examples: [[]] }),
                                availableTokens: z
                                  .array(z.any())
                                  .meta({ description: 'Available tokens.', examples: [[]] }),
                                giftCardMessages: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                giftCards: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCards.', examples: [[]] }),
                                installmentOptions: z
                                  .array(
                                    z
                                      .object({
                                        bin: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Bin.', examples: [null] }),
                                        installments: z
                                          .array(
                                            z
                                              .object({
                                                count: z
                                                  .int()
                                                  .meta({ description: 'Count.', examples: [1] }),
                                                hasInterestRate: z
                                                  .boolean()
                                                  .meta({
                                                    description: 'Has interest rate.',
                                                    examples: [false],
                                                  }),
                                                interestRate: z
                                                  .int()
                                                  .meta({
                                                    description: 'Interest rate.',
                                                    examples: [0],
                                                  }),
                                                sellerMerchantInstallments: z
                                                  .array(
                                                    z
                                                      .object({
                                                        count: z
                                                          .int()
                                                          .meta({
                                                            description: 'Count.',
                                                            examples: [1],
                                                          }),
                                                        hasInterestRate: z
                                                          .boolean()
                                                          .meta({
                                                            description: 'Has interest rate.',
                                                            examples: [false],
                                                          }),
                                                        id: z
                                                          .string()
                                                          .meta({
                                                            description: 'ID.',
                                                            examples: ['MERCH'],
                                                          }),
                                                        interestRate: z
                                                          .int()
                                                          .meta({
                                                            description: 'Interest rate.',
                                                            examples: [0],
                                                          }),
                                                        total: z
                                                          .int()
                                                          .meta({
                                                            description: 'Total.',
                                                            examples: [4200],
                                                          }),
                                                        value: z
                                                          .int()
                                                          .meta({
                                                            description: 'Value.',
                                                            examples: [4200],
                                                          }),
                                                      })
                                                      .meta({
                                                        examples: [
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
                                                  )
                                                  .meta({
                                                    description: 'Seller merchant installments.',
                                                    examples: [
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
                                                total: z
                                                  .int()
                                                  .meta({
                                                    description: 'Total.',
                                                    examples: [4200],
                                                  }),
                                                value: z
                                                  .int()
                                                  .meta({
                                                    description: 'Value.',
                                                    examples: [4200],
                                                  }),
                                              })
                                              .meta({
                                                examples: [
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
                                          )
                                          .meta({
                                            description: 'Installments.',
                                            examples: [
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
                                        paymentGroupName: z
                                          .string()
                                          .meta({
                                            description: 'Payment group name.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        paymentName: z
                                          .string()
                                          .meta({
                                            description: 'Payment name.',
                                            examples: ['Visa'],
                                          }),
                                        paymentSystem: z
                                          .string()
                                          .meta({
                                            description: 'Payment system.',
                                            examples: ['2'],
                                          }),
                                        value: z
                                          .int()
                                          .meta({ description: 'Value.', examples: [4200] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'installment options.',
                                    examples: [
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
                                paymentSystems: z
                                  .array(
                                    z
                                      .object({
                                        availablePayments: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description: 'Available payments.',
                                            examples: [''],
                                          }),
                                        description: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Description.', examples: [''] }),
                                        dueDate: z
                                          .string()
                                          .meta({
                                            description: 'Due date.',
                                            examples: ['2021-07-01T18:43:00.0264384Z'],
                                          }),
                                        groupName: z
                                          .string()
                                          .meta({
                                            description: 'Group name.',
                                            examples: ['promissoryPaymentGroup'],
                                          }),
                                        id: z.int().meta({ description: 'ID.', examples: [17] }),
                                        isCustom: z
                                          .boolean()
                                          .meta({
                                            description: 'If is custom or not.',
                                            examples: [false],
                                          }),
                                        name: z
                                          .string()
                                          .meta({ description: 'Name.', examples: ['Promissory'] }),
                                        requiresAuthentication: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires authentication.',
                                            examples: [false],
                                          }),
                                        requiresDocument: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires document or not.',
                                            examples: [false],
                                          }),
                                        stringId: z
                                          .string()
                                          .meta({ description: 'String ID.', examples: ['17'] }),
                                        template: z
                                          .string()
                                          .meta({
                                            description: 'Template.',
                                            examples: ['promissoryPaymentGroup-template'],
                                          }),
                                        validator: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Validator.', examples: [''] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'Payment systems.',
                                    examples: [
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
                                payments: z
                                  .array(z.any())
                                  .meta({ description: 'Payments.', examples: [[]] }),
                              })
                              .meta({
                                description: 'Payment options.',
                                examples: [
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
                            Price: z
                              .number()
                              .meta({ description: 'Price of the product.', examples: [42] }),
                            PriceValidUntil: z
                              .string()
                              .meta({
                                description: 'Price of the product valid until a certain date.',
                                examples: ['4000-01-01T03:00:00Z'],
                              }),
                            PriceWithoutDiscount: z
                              .number()
                              .meta({
                                description: 'Price of the product without discount.',
                                examples: [42],
                              }),
                            RewardValue: z
                              .number()
                              .meta({ description: 'Reward value of the product.', examples: [0] }),
                            SaleChannel: z
                              .int()
                              .meta({
                                description: 'Trade policy which the product is contained.',
                                examples: [0],
                              }),
                            Tax: z
                              .number()
                              .meta({ description: 'Tax of the product.', examples: [0] }),
                            Teasers: z
                              .array(z.any())
                              .meta({ description: 'Teasers.', examples: [[]] }),
                          })
                          .meta({
                            description: 'AKA Commertial Condition.',
                            examples: [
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
                        sellerDefault: z
                          .boolean()
                          .meta({
                            description: 'If the seller is default or not.',
                            examples: [true],
                          }),
                        sellerId: z
                          .string()
                          .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                        sellerName: z
                          .string()
                          .meta({
                            description: 'SKU seller name.',
                            examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of SKU sellers.',
                    examples: [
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
                unitMultiplier: z
                  .number()
                  .meta({
                    description:
                      'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                    examples: [1],
                  }),
              })
              .meta({
                examples: [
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
          )
          .meta({
            description: 'Array containing the product SKU general information.',
            examples: [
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
        link: z
          .string()
          .meta({
            description: 'Product URL.',
            examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
          }),
        linkText: z
          .string()
          .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
        metaTagDescription: z
          .string()
          .meta({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            examples: ['Category for Beers'],
          }),
        productClusters: z
          .object({})
          .meta({
            description: "Product clusters' IDs and names.",
            examples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
        productId: z.string().meta({ description: 'Product unique identifier.', examples: ['35'] }),
        productName: z
          .string()
          .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
        productReference: z
          .string()
          .meta({ description: 'Product reference.', examples: ['000806'] }),
        productReferenceCode: z
          .int()
          .nullable()
          .meta({ description: 'Product reference ID.', examples: [1234] }),
        productTitle: z
          .string()
          .meta({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            examples: ['Kit 6 cerveja Hoegaarden'],
          }),
        releaseDate: z
          .string()
          .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
        searchableClusters: z
          .object({})
          .meta({
            description: 'Searchable clusters IDs and names',
            examples: [{ '138': 'teste2' }],
          }),
      })
      .refine((val) =>
        [
          'Percentuals',
          'Percentual',
          'Total',
          'Teste de Api',
          'Ale',
          'Teste da Api2',
          'Alcool',
        ].every((key) => key in val),
      ),
  ),
})

export const getApiCatalogSystemPubProductsSearchSearchHandler = defineHandler({
  param: z.object({ search: z.string().meta({ examples: ['jacket'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(
    z
      .looseObject({
        allSpecifications: z
          .array(
            z.string().meta({ description: 'Product specification.', examples: ['Percentual'] }),
          )
          .meta({
            description: "Array of the product's specifications.",
            examples: [['Percentuals', 'Percentual']],
          }),
        allSpecificationsGroups: z
          .array(
            z
              .string()
              .meta({ description: 'Product specification group', examples: ['Teste da Api2'] }),
          )
          .meta({
            description: "Array of the product's specifications groups.",
            examples: [['Total', 'Teste da Api2']],
          }),
        brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
        brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
        brandImageUrl: z
          .string()
          .meta({
            description: "Product's brand image URL.",
            examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
          }),
        categories: z
          .array(z.any())
          .meta({
            description: "Array of the product's categories URLs.",
            examples: [['/Beers Beers Mesmo/']],
          }),
        categoriesIds: z
          .array(z.any())
          .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
        categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
        clusterHighlights: z
          .object({})
          .meta({ description: 'Cluster highlight ID and name.', examples: [{ '138': 'teste2' }] }),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
            examples: ['Description example'],
          }),
        items: z
          .array(
            z
              .object({
                Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                complementName: z
                  .string()
                  .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                ean: z
                  .string()
                  .meta({
                    description:
                      'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                    examples: ['12345567'],
                  }),
                estimatedDateArrival: z
                  .string()
                  .nullable()
                  .meta({ description: 'Estimated date arrival.', examples: [''] }),
                images: z
                  .array(
                    z
                      .object({
                        imageId: z
                          .string()
                          .meta({ description: 'Image ID.', examples: ['155489'] }),
                        imageLabel: z
                          .string()
                          .meta({ description: 'Image label.', examples: ['Label test'] }),
                        imageLastModified: z
                          .string()
                          .meta({
                            description: 'Date and time of the last update of the image.',
                            examples: ['2020-10-07T12:49:27.5800000Z'],
                          }),
                        imageTag: z
                          .string()
                          .meta({
                            description: 'Image tag.',
                            examples: [
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            ],
                          }),
                        imageText: z
                          .string()
                          .nullable()
                          .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                        imageUrl: z
                          .string()
                          .meta({
                            description: 'Image URL.',
                            examples: [
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            ],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of information about the SKU image.',
                    examples: [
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
                isKit: z
                  .boolean()
                  .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                kitItems: z
                  .array(
                    z
                      .object({
                        amount: z
                          .int()
                          .meta({
                            description: 'Amount of the SKU component in the kit.',
                            examples: [6],
                          }),
                        itemId: z
                          .string()
                          .meta({ description: 'SKU kit component ID.', examples: ['310118466'] }),
                      })
                      .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                  )
                  .meta({
                    description: 'Array with information of SKUs components from a Kit.',
                    examples: [[{ amount: 6, itemId: '310118466' }]],
                  }),
                measurementUnit: z
                  .string()
                  .meta({
                    description:
                      "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                    examples: ['un'],
                  }),
                modalType: z
                  .string()
                  .nullable()
                  .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                nameComplete: z
                  .string()
                  .meta({
                    description: 'SKU complete name.',
                    examples: ['Kit de Hoegaarden Kit com 6'],
                  }),
                referenceId: z
                  .array(
                    z
                      .object({
                        Key: z
                          .string()
                          .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                        Value: z
                          .string()
                          .meta({
                            description:
                              'Unique reference code used internally for organizational purposes.',
                            examples: ['000806'],
                          }),
                      })
                      .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                  )
                  .meta({
                    description: 'Reference code ID.',
                    examples: [[{ Key: 'RefId', Value: '000806' }]],
                  }),
                sellers: z
                  .array(
                    z
                      .object({
                        addToCartLink: z
                          .string()
                          .meta({
                            description: 'URL to add the product to the cart.',
                            examples: [
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            ],
                          }),
                        commertialOffer: z
                          .object({
                            AvailableQuantity: z
                              .int()
                              .meta({
                                description: 'Use the `IsAvailable` field instead.',
                                examples: [16],
                              }),
                            BuyTogether: z
                              .array(z.any())
                              .meta({
                                description:
                                  'Array of other products that can be bought together with the product in question.',
                                examples: [[]],
                              }),
                            CacheVersionUsedToCallCheckout: z
                              .string()
                              .meta({
                                description: 'Cache version used to call checkout.',
                                examples: ['95EF7E5476DF276E679167A399FE3103_'],
                              }),
                            DeliverySlaSamples: z
                              .array(
                                z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [null] }),
                                  })
                                  .meta({ examples: [{ DeliverySlaPerTypes: [], Region: null }] }),
                              )
                              .meta({
                                description: 'Delivery SLA samples.',
                                examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                              }),
                            DeliverySlaSamplesPerRegion: z
                              .object({
                                '0': z
                                  .object({
                                    DeliverySlaPerTypes: z
                                      .array(z.any())
                                      .meta({
                                        description: 'Delivery SLA per types.',
                                        examples: [[]],
                                      }),
                                    Region: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'Region.', examples: [''] }),
                                  })
                                  .meta({
                                    description: 'Delivery SLA ID.',
                                    examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Delivery SLA samples per region.',
                                examples: [{ '0': { DeliverySlaPerTypes: [], Region: 'null' } }],
                              }),
                            DiscountHighLight: z
                              .array(z.any())
                              .meta({ description: 'Discount hightlight.', examples: [[]] }),
                            GetInfoErrorMessage: z
                              .string()
                              .nullable()
                              .meta({ description: 'Get info error message.', examples: [null] }),
                            GiftSkuIds: z
                              .array(z.any())
                              .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                            Installments: z
                              .array(
                                z
                                  .object({
                                    InterestRate: z
                                      .number()
                                      .meta({
                                        description: 'Interest rate of the installment.',
                                        examples: [0],
                                      }),
                                    Name: z
                                      .string()
                                      .meta({
                                        description: 'Name of the installment.',
                                        examples: ['Visa à vista'],
                                      }),
                                    NumberOfInstallments: z
                                      .int()
                                      .meta({
                                        description: 'Number of the installment.',
                                        examples: [1],
                                      }),
                                    PaymentSystemGroupName: z
                                      .string()
                                      .meta({
                                        description:
                                          'Payment system group name of the installment.',
                                        examples: ['creditCardPaymentGroup'],
                                      }),
                                    PaymentSystemName: z
                                      .string()
                                      .meta({
                                        description: 'Payment system name of the installment.',
                                        examples: ['Visa'],
                                      }),
                                    TotalValuePlusInterestRate: z
                                      .number()
                                      .meta({
                                        description:
                                          'Total value plus interest rate of the installment.',
                                        examples: [42],
                                      }),
                                    Value: z
                                      .number()
                                      .meta({
                                        description: 'Value of the installment.',
                                        examples: [42],
                                      }),
                                  })
                                  .meta({
                                    examples: [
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
                              )
                              .meta({
                                description: 'Installments options.',
                                examples: [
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
                            IsAvailable: z
                              .boolean()
                              .meta({
                                description: 'If the product is available or not.',
                                examples: [true],
                              }),
                            ItemMetadataAttachment: z
                              .array(z.any())
                              .meta({ description: 'Item metadata attachment.', examples: [[]] }),
                            ListPrice: z
                              .number()
                              .meta({ description: 'List price of the product.', examples: [42] }),
                            PaymentOptions: z
                              .object({
                                availableAccounts: z
                                  .array(z.any())
                                  .meta({ description: 'Available accounts.', examples: [[]] }),
                                availableTokens: z
                                  .array(z.any())
                                  .meta({ description: 'Available tokens.', examples: [[]] }),
                                giftCardMessages: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                giftCards: z
                                  .array(z.any())
                                  .meta({ description: 'GiftCards.', examples: [[]] }),
                                installmentOptions: z
                                  .array(
                                    z
                                      .object({
                                        bin: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Bin.', examples: [null] }),
                                        installments: z
                                          .array(
                                            z
                                              .object({
                                                count: z
                                                  .int()
                                                  .meta({ description: 'Count.', examples: [1] }),
                                                hasInterestRate: z
                                                  .boolean()
                                                  .meta({
                                                    description: 'Has interest rate.',
                                                    examples: [false],
                                                  }),
                                                interestRate: z
                                                  .int()
                                                  .meta({
                                                    description: 'Interest rate.',
                                                    examples: [0],
                                                  }),
                                                sellerMerchantInstallments: z
                                                  .array(
                                                    z
                                                      .object({
                                                        count: z
                                                          .int()
                                                          .meta({
                                                            description: 'Count.',
                                                            examples: [1],
                                                          }),
                                                        hasInterestRate: z
                                                          .boolean()
                                                          .meta({
                                                            description: 'Has interest rate.',
                                                            examples: [false],
                                                          }),
                                                        id: z
                                                          .string()
                                                          .meta({
                                                            description: 'ID.',
                                                            examples: ['MERCH'],
                                                          }),
                                                        interestRate: z
                                                          .int()
                                                          .meta({
                                                            description: 'Interest rate.',
                                                            examples: [0],
                                                          }),
                                                        total: z
                                                          .int()
                                                          .meta({
                                                            description: 'Total.',
                                                            examples: [4200],
                                                          }),
                                                        value: z
                                                          .int()
                                                          .meta({
                                                            description: 'Value.',
                                                            examples: [4200],
                                                          }),
                                                      })
                                                      .meta({
                                                        examples: [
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
                                                  )
                                                  .meta({
                                                    description: 'Seller merchant installments.',
                                                    examples: [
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
                                                total: z
                                                  .int()
                                                  .meta({
                                                    description: 'Total.',
                                                    examples: [4200],
                                                  }),
                                                value: z
                                                  .int()
                                                  .meta({
                                                    description: 'Value.',
                                                    examples: [4200],
                                                  }),
                                              })
                                              .meta({
                                                examples: [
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
                                          )
                                          .meta({
                                            description: 'Installments.',
                                            examples: [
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
                                        paymentGroupName: z
                                          .string()
                                          .meta({
                                            description: 'Payment group name.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        paymentName: z
                                          .string()
                                          .meta({
                                            description: 'Payment name.',
                                            examples: ['Visa'],
                                          }),
                                        paymentSystem: z
                                          .string()
                                          .meta({
                                            description: 'Payment system.',
                                            examples: ['2'],
                                          }),
                                        value: z
                                          .int()
                                          .meta({ description: 'Value.', examples: [4200] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'installment options.',
                                    examples: [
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
                                paymentSystems: z
                                  .array(
                                    z
                                      .object({
                                        availablePayments: z
                                          .string()
                                          .nullable()
                                          .meta({
                                            description: 'Available payments.',
                                            examples: [''],
                                          }),
                                        description: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Description.', examples: [''] }),
                                        dueDate: z
                                          .string()
                                          .meta({
                                            description: 'Due date.',
                                            examples: ['2021-07-01T18:43:00.0264384Z'],
                                          }),
                                        groupName: z
                                          .string()
                                          .meta({
                                            description: 'Group name.',
                                            examples: ['promissoryPaymentGroup'],
                                          }),
                                        id: z.int().meta({ description: 'ID.', examples: [17] }),
                                        isCustom: z
                                          .boolean()
                                          .meta({
                                            description: 'If is custom or not.',
                                            examples: [false],
                                          }),
                                        name: z
                                          .string()
                                          .meta({ description: 'Name.', examples: ['Promissory'] }),
                                        requiresAuthentication: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires authentication.',
                                            examples: [false],
                                          }),
                                        requiresDocument: z
                                          .boolean()
                                          .meta({
                                            description: 'If requires document or not.',
                                            examples: [false],
                                          }),
                                        stringId: z
                                          .string()
                                          .meta({ description: 'String ID.', examples: ['17'] }),
                                        template: z
                                          .string()
                                          .meta({
                                            description: 'Template.',
                                            examples: ['promissoryPaymentGroup-template'],
                                          }),
                                        validator: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Validator.', examples: [''] }),
                                      })
                                      .meta({
                                        examples: [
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
                                  )
                                  .meta({
                                    description: 'Payment systems.',
                                    examples: [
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
                                payments: z
                                  .array(z.any())
                                  .meta({ description: 'Payments.', examples: [[]] }),
                              })
                              .meta({
                                description: 'Payment options.',
                                examples: [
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
                            Price: z
                              .number()
                              .meta({ description: 'Price of the product.', examples: [42] }),
                            PriceValidUntil: z
                              .string()
                              .meta({
                                description: 'Price of the product valid until a certain date.',
                                examples: ['4000-01-01T03:00:00Z'],
                              }),
                            PriceWithoutDiscount: z
                              .number()
                              .meta({
                                description: 'Price of the product without discount.',
                                examples: [42],
                              }),
                            RewardValue: z
                              .number()
                              .meta({ description: 'Reward value of the product.', examples: [0] }),
                            SaleChannel: z
                              .int()
                              .meta({
                                description: 'Trade policy which the product is contained.',
                                examples: [0],
                              }),
                            Tax: z
                              .number()
                              .meta({ description: 'Tax of the product.', examples: [0] }),
                            Teasers: z
                              .array(z.any())
                              .meta({ description: 'Teasers.', examples: [[]] }),
                          })
                          .meta({
                            description: 'AKA Commertial Condition.',
                            examples: [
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
                        sellerDefault: z
                          .boolean()
                          .meta({
                            description: 'If the seller is default or not.',
                            examples: [true],
                          }),
                        sellerId: z
                          .string()
                          .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                        sellerName: z
                          .string()
                          .meta({
                            description: 'SKU seller name.',
                            examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                          }),
                      })
                      .meta({
                        examples: [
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
                  )
                  .meta({
                    description: 'Array of SKU sellers.',
                    examples: [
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
                unitMultiplier: z
                  .number()
                  .meta({
                    description:
                      'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                    examples: [1],
                  }),
              })
              .meta({
                examples: [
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
          )
          .meta({
            description: 'Array containing the product SKU general information.',
            examples: [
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
        link: z
          .string()
          .meta({
            description: 'Product URL.',
            examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
          }),
        linkText: z
          .string()
          .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
        metaTagDescription: z
          .string()
          .meta({
            description:
              "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
            examples: ['Category for Beers'],
          }),
        productClusters: z
          .object({})
          .meta({
            description: "Product clusters' IDs and names.",
            examples: [
              {
                '138': 'teste2',
                '143': 'NaoPesquisavel',
                '146': 'colecaotestesubcategoria',
                '161': 'merch_import_test1',
              },
            ],
          }),
        productId: z.string().meta({ description: 'Product unique identifier.', examples: ['35'] }),
        productName: z
          .string()
          .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
        productReference: z
          .string()
          .meta({ description: 'Product reference.', examples: ['000806'] }),
        productReferenceCode: z
          .int()
          .nullable()
          .meta({ description: 'Product reference ID.', examples: [1234] }),
        productTitle: z
          .string()
          .meta({
            description:
              'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
            examples: ['Kit 6 cerveja Hoegaarden'],
          }),
        releaseDate: z
          .string()
          .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
        searchableClusters: z
          .object({})
          .meta({
            description: 'Searchable clusters IDs and names',
            examples: [{ '138': 'teste2' }],
          }),
      })
      .refine((val) =>
        [
          'Percentuals',
          'Percentual',
          'Total',
          'Teste de Api',
          'Ale',
          'Teste da Api2',
          'Alcool',
        ].every((key) => key in val),
      ),
  ),
})

export const getBuscaautocompleteHandler = defineHandler({
  query: z.object({ productNameContains: z.string().meta({ examples: ['jeans'] }) }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z
    .object({
      itemsReturned: z
        .array(
          z
            .object({
              criteria: z
                .string()
                .nullable()
                .meta({
                  description: 'Item criteria.',
                  examples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
                }),
              href: z
                .string()
                .meta({
                  description: 'Item URL.',
                  examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                }),
              items: z
                .object({
                  imageUrl: z
                    .string()
                    .meta({
                      description: 'Product image URL.',
                      examples: [
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      ],
                    })
                    .exactOptional(),
                  itemId: z
                    .string()
                    .meta({ description: 'Item ID.', examples: ['3'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Product name.', examples: ['Llf'] })
                    .exactOptional(),
                  nameComplete: z
                    .string()
                    .meta({ description: 'Complete product name.', examples: ['Cacilds Llf'] })
                    .exactOptional(),
                  productId: z
                    .string()
                    .meta({ description: 'Product ID.', examples: ['1'] })
                    .exactOptional(),
                })
                .meta({
                  description: 'Array of products.',
                  examples: [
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
              name: z.string().meta({ description: 'Item name.', examples: ['cacilds - llf'] }),
              thumb: z
                .string()
                .meta({
                  description: 'Item thumbnail.',
                  examples: [
                    '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                  ],
                }),
              thumbUrl: z
                .string()
                .nullable()
                .meta({
                  description: 'Item thumbnail URL.',
                  examples: [
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  ],
                }),
            })
            .meta({
              examples: [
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
        )
        .meta({
          description: 'Autocomplete returned items.',
          examples: [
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
    })
    .meta({
      description: 'The root schema comprises the entire JSON document.',
      examples: [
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
})
