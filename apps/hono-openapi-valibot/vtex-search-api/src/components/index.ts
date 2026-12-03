import * as v from 'valibot'

export const AplicativosDeTVSchema = v.pipe(
  v.pipe(
    v.object({
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [
        {
          Link: '/eletronicos/tv/Crackle?map=c,c,specificationFilter_1517',
          Name: 'Crackle',
          Quantity: 4,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'AplicativosDeTV' }),
)

export type AplicativosDeTV = v.InferOutput<typeof AplicativosDeTVSchema>

export const BrandSchema = v.pipe(
  v.pipe(
    v.object({
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({ examples: [{ Link: '/eletronicos/tv/Philips', Name: 'Philips', Quantity: 1 }] }),
  ),
  v.metadata({ ref: 'Brand' }),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const Child1Schema = v.pipe(
  v.pipe(
    v.object({
      Children: v.pipe(v.array(v.string()), v.description('')),
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [{ Children: [], Link: '/Eletronicos/TV/TV-LED', Name: 'TV LED', Quantity: 6 }],
    }),
  ),
  v.metadata({ ref: 'Child1' }),
)

export type Child1 = v.InferOutput<typeof Child1Schema>

export const ChildSchema = v.pipe(
  v.pipe(
    v.object({
      Children: v.pipe(v.array(Child1Schema), v.description('')),
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Child' }),
)

export type Child = v.InferOutput<typeof ChildSchema>

export const CategoriesTreeSchema = v.pipe(
  v.pipe(
    v.object({
      Children: v.pipe(v.array(ChildSchema), v.description('')),
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CategoriesTree' }),
)

export type CategoriesTree = v.InferOutput<typeof CategoriesTreeSchema>

export const DeliverySlaPerType2Schema = v.pipe(
  v.partial(
    v.object({ EstimatedTimeSpanToDelivery: v.string(), Price: v.number(), TypeName: v.string() }),
  ),
  v.metadata({ ref: 'DeliverySlaPerType2' }),
)

export type DeliverySlaPerType2 = v.InferOutput<typeof DeliverySlaPerType2Schema>

export const Region2Schema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        CountryCode: v.string(),
        CultureInfoName: v.string(),
        Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        IsPersisted: v.boolean(),
        IsRemoved: v.boolean(),
        Name: v.string(),
        ZipCode: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'Region2' }),
)

export type Region2 = v.InferOutput<typeof Region2Schema>

export const DeliverySlaSampleSchema = v.pipe(
  v.pipe(
    v.object({
      DeliverySlaPerTypes: v.pipe(v.array(DeliverySlaPerType2Schema), v.description('')),
      Region: Region2Schema,
    }),
    v.metadata({ examples: [{ DeliverySlaPerTypes: [], Region: null }] }),
  ),
  v.metadata({ ref: 'DeliverySlaSample' }),
)

export type DeliverySlaSample = v.InferOutput<typeof DeliverySlaSampleSchema>

export const DeliverySlaPerTypeSchema = v.pipe(
  v.pipe(
    v.object({ EstimatedTimeSpanToDelivery: v.string(), Price: v.number(), TypeName: v.string() }),
    v.metadata({
      examples: [{ EstimatedTimeSpanToDelivery: '00:00:00', Price: 4.11, TypeName: 'Econômica' }],
    }),
  ),
  v.metadata({ ref: 'DeliverySlaPerType' }),
)

export type DeliverySlaPerType = v.InferOutput<typeof DeliverySlaPerTypeSchema>

export const RegionSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        CountryCode: v.string(),
        CultureInfoName: v.string(),
        Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        IsPersisted: v.boolean(),
        IsRemoved: v.boolean(),
        Name: v.string(),
        ZipCode: v.string(),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const GeneratedObjectSchema = v.pipe(
  v.pipe(
    v.object({
      DeliverySlaPerTypes: v.pipe(v.array(DeliverySlaPerTypeSchema), v.description('')),
      Region: RegionSchema,
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'generatedObject' }),
)

export type GeneratedObject = v.InferOutput<typeof GeneratedObjectSchema>

export const InstallmentSchema = v.pipe(
  v.pipe(
    v.object({
      InterestRate: v.number(),
      Name: v.string(),
      NumberOfInstallments: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PaymentSystemGroupName: v.string(),
      PaymentSystemName: v.string(),
      TotalValuePlusInterestRate: v.number(),
      Value: v.number(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Installment' }),
)

export type Installment = v.InferOutput<typeof InstallmentSchema>

export const CommertialOfferSchema = v.pipe(
  v.object({
    AvailableQuantity: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    BuyTogether: v.pipe(v.array(v.string()), v.description('')),
    CacheVersionUsedToCallCheckout: v.string(),
    DeliverySlaSamples: v.pipe(v.array(DeliverySlaSampleSchema), v.description('')),
    DeliverySlaSamplesPerRegion: v.record(v.string(), GeneratedObjectSchema),
    DiscountHighLight: v.pipe(v.array(v.string()), v.description('')),
    GetInfoErrorMessage: v.nullable(v.string()),
    GiftSkuIds: v.pipe(v.array(v.string()), v.description('')),
    Installments: v.pipe(v.array(InstallmentSchema), v.description('')),
    ListPrice: v.number(),
    Price: v.number(),
    PriceValidUntil: v.string(),
    Tax: v.number(),
    Teasers: v.pipe(v.array(v.string()), v.description('')),
  }),
  v.metadata({ ref: 'CommertialOffer' }),
)

export type CommertialOffer = v.InferOutput<typeof CommertialOfferSchema>

export const DepartmentSchema = v.pipe(
  v.pipe(
    v.object({
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [{ Link: '/Eletro-Eletronicos', Name: 'Eletro-Eletronicos', Quantity: 20 }],
    }),
  ),
  v.metadata({ ref: 'Department' }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      imageId: v.string(),
      imageLabel: v.string(),
      imageTag: v.string(),
      imageText: v.nullable(v.string()),
      imageUrl: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ReferenceIdSchema = v.pipe(
  v.pipe(
    v.object({ Key: v.string(), Value: v.string() }),
    v.metadata({ examples: [{ Key: 'RefId', Value: '969697' }] }),
  ),
  v.metadata({ ref: 'ReferenceId' }),
)

export type ReferenceId = v.InferOutput<typeof ReferenceIdSchema>

export const SellerSchema = v.pipe(
  v.object({
    addToCartLink: v.string(),
    commertialOffer: CommertialOfferSchema,
    sellerDefault: v.boolean(),
    sellerId: v.string(),
    sellerName: v.string(),
  }),
  v.metadata({ ref: 'Seller' }),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const ItemSchema = v.pipe(
  v.object({
    COR: v.optional(v.pipe(v.array(v.string()), v.description(''))),
    TAMANHO: v.optional(v.pipe(v.array(v.string()), v.description(''))),
    complementName: v.string(),
    ean: v.string(),
    images: v.pipe(v.array(ImageSchema), v.description('')),
    itemId: v.string(),
    measurementUnit: v.string(),
    name: v.string(),
    nameComplete: v.string(),
    referenceId: v.optional(v.pipe(v.array(ReferenceIdSchema), v.description(''))),
    sellers: v.pipe(v.array(SellerSchema), v.description('')),
    unitMultiplier: v.number(),
    variations: v.optional(v.pipe(v.array(v.string()), v.description(''))),
  }),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ExampleSchema = v.pipe(
  v.object({
    brand: v.string(),
    categories: v.pipe(v.array(v.string()), v.description('')),
    description: v.nullable(v.string()),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    link: v.string(),
    linkText: v.string(),
    productId: v.string(),
    productName: v.string(),
    productReference: v.string(),
  }),
  v.metadata({ ref: 'Example' }),
)

export type Example = v.InferOutput<typeof ExampleSchema>

export const ResoluOSchema = v.pipe(
  v.pipe(
    v.object({
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [
        {
          Link: '/eletronicos/tv/Full-HD?map=c,c,specificationFilter_73',
          Name: 'Full-HD',
          Quantity: 10,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ResoluO' }),
)

export type ResoluO = v.InferOutput<typeof ResoluOSchema>

export const TamanhoDaTelaSchema = v.pipe(
  v.pipe(
    v.object({
      Link: v.string(),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
      examples: [
        {
          Link: '/eletronicos/tv/Acima de 51 pol.?map=c,c,specificationFilter_74',
          Name: 'Acima de 51 pol.',
          Quantity: 3,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TamanhoDaTela' }),
)

export type TamanhoDaTela = v.InferOutput<typeof TamanhoDaTelaSchema>

export const SpecificationFiltersSchema = v.pipe(
  v.pipe(
    v.object({
      'Aplicativos de TV': v.pipe(v.array(AplicativosDeTVSchema), v.description('')),
      Resolução: v.pipe(v.array(ResoluOSchema), v.description('')),
      'Tamanho da Tela': v.pipe(v.array(TamanhoDaTelaSchema), v.description('')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SpecificationFilters' }),
)

export type SpecificationFilters = v.InferOutput<typeof SpecificationFiltersSchema>

export const Example2Schema = v.pipe(
  v.pipe(
    v.object({
      Brands: v.pipe(v.array(BrandSchema), v.description('')),
      CategoriesTrees: v.pipe(v.array(CategoriesTreeSchema), v.description('')),
      Departments: v.pipe(v.array(DepartmentSchema), v.description('')),
      SpecificationFilters: SpecificationFiltersSchema,
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Example2' }),
)

export type Example2 = v.InferOutput<typeof Example2Schema>

export const ItemsReturnedSchema = v.pipe(
  v.pipe(
    v.object({
      criteria: v.nullable(v.string()),
      href: v.string(),
      name: v.string(),
      thumb: v.string(),
    }),
    v.metadata({
      examples: [
        {
          criteria: '£geladeira em Departamento 8¢/departamento-8/geladeira',
          href: 'https://ambienteqa.vtexcommercestable.com.br/departamento-8/geladeira',
          name: 'geladeira em Departamento 8',
          thumb: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ItemsReturned' }),
)

export type ItemsReturned = v.InferOutput<typeof ItemsReturnedSchema>

export const Example3Schema = v.pipe(
  v.pipe(
    v.object({ itemsReturned: v.pipe(v.array(ItemsReturnedSchema), v.description('')) }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Example3' }),
)

export type Example3 = v.InferOutput<typeof Example3Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
