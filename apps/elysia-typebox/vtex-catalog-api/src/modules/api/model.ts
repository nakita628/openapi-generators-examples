import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentResponseSchema,
  BrandGetSchema,
  GetCategoryTreeSchema,
  GetSpecFieldValueSchema,
  GetorUpdateProductSpecificationSchema,
  SKUSpecificationResponseSchema,
  SkulistbyProductIdSchema,
  SpecificationsGroupSchema,
} from '../../components/schemas'

export const ApiModel = {
  GetGiftListParams: t.Object({ listId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  GetGiftListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetGiftListResponse200: t.Object(
    {
      IsPublic: t.Optional(
        t.Boolean({
          example: true,
          title: 'IsPublic',
          description: 'Defines if the gift list is public.',
        }),
      ),
      address: t.Optional(
        t.Union([
          t.String({
            example: 'Botafogo',
            title: 'address',
            description: 'Address of the gift list.',
          }),
          t.Null(),
        ]),
      ),
      dateCreated: t.Optional(
        t.String({
          example: '2013-10-31T19:03:00',
          title: 'dateCreated',
          description: 'Date when the gift list was created.',
        }),
      ),
      eventCity: t.Optional(
        t.String({
          example: 'Rio de Janeiro',
          title: 'eventCity',
          description: 'City of the event associated with the Gift List.',
        }),
      ),
      eventDate: t.Optional(
        t.String({
          example: '2014-07-20T00:00:00',
          title: 'eventDate',
          description: 'Date of the event associated with the Gift List.',
        }),
      ),
      eventLocation: t.Optional(
        t.String({
          example: 'Botafogo',
          title: 'eventLocation',
          description: 'Location of the event associated with the Gift List.',
        }),
      ),
      eventState: t.Optional(
        t.String({
          example: 'RJ',
          title: 'eventState',
          description: 'State of the event associated with the Gift List.',
        }),
      ),
      fileId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 155233,
            title: 'fileId',
            description: 'File ID.',
          }),
          t.Null(),
        ]),
      ),
      fileUrl: t.Optional(
        t.Union([
          t.String({
            example: '/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg',
            title: 'fileUrl',
            description: 'File URL.',
          }),
          t.Null(),
        ]),
      ),
      giftCardId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          title: 'giftCardId',
          description: 'Gift Card ID.',
        }),
      ),
      giftCardRechargeSkuId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'giftCardRechargeSkuId',
            description: 'ID of the SKU that recharges the gift card.',
          }),
          t.Null(),
        ]),
      ),
      giftListId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'giftListId',
          description: 'Gift List ID.',
        }),
      ),
      giftListMembers: t.Optional(
        t.Array(
          t.Object(
            {
              clientId: t.Optional(
                t.Union([t.String({ title: 'clientId', description: 'Client ID.' }), t.Null()]),
              ),
              giftListId: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  title: 'giftListId',
                  description: 'Gift List ID.',
                }),
              ),
              giftListMemberId: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  title: 'giftListMemberId',
                  description: 'Gift List member ID.',
                }),
              ),
              isActive: t.Optional(
                t.Boolean({
                  title: 'isActive',
                  description: 'Defines if the Gift List user is active or not.',
                }),
              ),
              isAdmin: t.Optional(
                t.Boolean({
                  title: 'isAdmin',
                  description:
                    'Defines if the Gift List member is an administrator of the Gift List or not.',
                }),
              ),
              name: t.Optional(
                t.String({ title: 'name', description: 'Name of the Gift List member.' }),
              ),
              surname: t.Optional(
                t.String({ title: 'surname', description: 'Surname of the Gift List member.' }),
              ),
              text1: t.Optional(
                t.Union([
                  t.String({ title: 'text1', description: 'Complementary text.' }),
                  t.Null(),
                ]),
              ),
              text2: t.Optional(
                t.Union([
                  t.String({ title: 'text2', description: 'Complementary text.' }),
                  t.Null(),
                ]),
              ),
              title: t.Optional(
                t.Union([
                  t.String({ title: 'title', description: 'Title of the Gift List member.' }),
                  t.Null(),
                ]),
              ),
              userId: t.Optional(t.String({ title: 'userId', description: 'User ID.' })),
            },
            {
              example: {
                clientId: null,
                giftListId: 2,
                giftListMemberId: 1,
                isActive: true,
                isAdmin: true,
                name: 'Rafael',
                surname: 'Villa-Verde',
                text1: null,
                text2: null,
                title: null,
                userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
              },
              description: 'Object with information about each gift list member.',
            },
          ),
          { title: 'giftListMembers', description: 'Array of members of the gift list.' },
        ),
      ),
      giftListSkuIds: t.Optional(
        t.Array(t.String({ description: 'SKU ID.' }), {
          title: 'giftListSkuIds',
          description: 'Array with the IDs of SKUs that are part of the gift list.',
        }),
      ),
      giftListTypeId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'giftListTypeId',
          description: 'Gift List Type ID.',
        }),
      ),
      giftListTypeName: t.Optional(
        t.String({
          example: 'Wedding list',
          title: 'giftListTypeName',
          description: 'Gift List Type name.',
        }),
      ),
      isActive: t.Optional(
        t.Boolean({
          example: true,
          title: 'isActive',
          description: 'Defines if the gift list is active.',
        }),
      ),
      isAddressOk: t.Optional(
        t.Boolean({
          example: false,
          title: 'isAddressOk',
          description: 'Validates the address of the gift list.',
        }),
      ),
      memberNames: t.Optional(
        t.String({
          example: 'Rafael Villa-Verde',
          title: 'memberNames',
          description: 'Name of the members of the gift list.',
        }),
      ),
      message: t.Optional(
        t.String({
          example: 'This is a gift list for my wedding.',
          title: 'message',
          description: 'Gift List message.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My list', title: 'name', description: 'Gift List name.' }),
      ),
      profileSystemUserAddressName: t.Optional(
        t.String({
          example: 'CASA',
          title: 'profileSystemUserAddressName',
          description: "Name of the user's address.",
        }),
      ),
      profileSystemUserId: t.Optional(
        t.String({
          example: 'a6e7d995-e884-409d-911f-36b25c40169a',
          title: 'profileSystemUserId',
          description: 'User ID on Profile System.',
        }),
      ),
      shipsToOwner: t.Optional(
        t.Boolean({
          example: false,
          title: 'shipsToOwner',
          description:
            'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
        }),
      ),
      telemarketingId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'telemarketingId',
            description: 'Telemarketing ID.',
          }),
          t.Null(),
        ]),
      ),
      telemarketingObservation: t.Optional(
        t.String({
          example: '',
          title: 'telemarketingObservation',
          description: 'Telemarketing observation.',
        }),
      ),
      urlFolder: t.Optional(
        t.String({
          example: 'myweddinglist',
          title: 'urlFolder',
          description: 'Slug of the gift list that will be part of its URL.',
        }),
      ),
      userId: t.Optional(
        t.String({
          example: 'a6e7d995-e884-409d-911f-36b25c40169a',
          title: 'userId',
          description: 'User ID.',
        }),
      ),
      version: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'version',
          description: 'Version of the gift list.',
        }),
      ),
    },
    {
      example: {
        IsPublic: false,
        address: null,
        clientId: 3,
        dateCreated: '2011-05-04T13:23:00',
        eventCity: '',
        eventDate: '2012-12-21T00:00:00',
        eventLocation: '',
        eventState: '',
        fileId: null,
        fileUrl: null,
        giftCardId: 2,
        giftCardRechargeSkuId: null,
        giftListId: 1,
        giftListMembers: [],
        giftListSkuIds: [],
        giftListTypeId: 1,
        giftListTypeName: 'Lista de Casamento',
        isActive: false,
        isAddressOk: true,
        memberNames: 'sei lá',
        message: 'mensageeeem',
        name: 'My list',
        profileSystemUserAddressName: 'CASA',
        profileSystemUserId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
        shipsToOwner: false,
        telemarketingId: null,
        telemarketingObservation: '',
        urlFolder: 'lili',
        userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
        version: 1,
      },
      title: '',
      description: 'Object with information about the Gift List.',
    },
  ),
  ReviewRateProductParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  ReviewRateProductHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ReviewRateProductResponse200: t.Number({ example: 3, description: 'Review rate numeber.' }),
  postApiCatalogPvtAttachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtAttachmentByAttachmentidParams: t.Object({
    attachmentid: t.String({ example: '8' }),
  }),
  getApiCatalogPvtAttachmentByAttachmentidHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtAttachmentByAttachmentidParams: t.Object({
    attachmentid: t.String({ example: 'vtexcommercestable' }),
  }),
  putApiCatalogPvtAttachmentByAttachmentidHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtAttachmentByAttachmentidParams: t.Object({
    attachmentid: t.String({ example: 'vtexcommercestable' }),
  }),
  deleteApiCatalogPvtAttachmentByAttachmentidHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtAttachmentsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtAttachmentsResponse200: t.Object(
    {
      Data: t.Optional(
        t.Array(AttachmentResponseSchema, {
          title: 'Data',
          description: 'Array containing attachments data.',
        }),
      ),
      Page: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Page',
          description: 'Current page of results.',
        }),
      ),
      Size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 11,
          title: 'Size',
          description: 'Total number of results in the current page.',
        }),
      ),
      TotalPage: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'TotalPage',
          description: 'Total number of pages with results.',
        }),
      ),
      TotalRows: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 11,
          title: 'TotalRows',
          description: 'Total number of rows with results.',
        }),
      ),
    },
    { title: '' },
  ),
  postApiCatalogPvtBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtBrandByBrandIdParams: t.Object({ brandId: t.String({ example: '123' }) }),
  getApiCatalogPvtBrandByBrandIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtBrandByBrandIdParams: t.Object({ brandId: t.String({ example: '123' }) }),
  putApiCatalogPvtBrandByBrandIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtBrandByBrandIdParams: t.Object({ brandId: t.String({ example: '123' }) }),
  deleteApiCatalogPvtBrandByBrandIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtCategoryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtCategoryByCategoryIdParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991, example: 9289 }),
  }),
  getApiCatalogPvtCategoryByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtCategoryByCategoryIdParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991, example: 9289 }),
  }),
  putApiCatalogPvtCategoryByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtCategoryByCategoryIdBody: t.Object({
    ActiveStoreFrontLink: t.Boolean({
      example: true,
      title: 'ActiveStoreFrontLink',
      description: 'If true, the Category link becomes active in store.',
    }),
    AdWordsRemarketingCode: t.String({
      example: 'Sale',
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Description: t.String({
      example:
        'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
      title: 'Description',
      description: 'Text used in meta description tag for Category page.',
    }),
    FatherCategoryId: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'FatherCategoryId',
        description: 'ID of the parent category, apply in case of category and subcategory.',
      }),
      t.Null(),
    ]),
    GlobalCategoryId: t.Integer({
      maximum: 9007199254740991,
      example: 222,
      title: 'GlobalCategoryId',
      description: 'Google Global Category ID.',
    }),
    IsActive: t.Boolean({
      example: true,
      title: 'IsActive',
      description: 'If true, the Category page becomes available in store.',
    }),
    Keywords: t.String({
      example: 'Kitchen, Laundry, Appliances',
      title: 'Keywords',
      description: 'Substitute words for the Category.',
    }),
    LomadeeCampaignCode: t.String({
      example: 'Sale',
      description: 'This is a legacy field. Do not take this information into consideration.',
      deprecated: true,
    }),
    Name: t.String({ example: 'Home Appliances', title: 'Name', description: 'Category name.' }),
    Score: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      title: 'Score',
      description: 'Score for search sorting order.',
    }),
    ShowBrandFilter: t.Boolean({
      example: true,
      title: 'ShowBrandFilter',
      description: 'If true, the Category page displays a Brand filter.',
    }),
    ShowInStoreFront: t.Boolean({
      example: true,
      title: 'ShowInStoreFront',
      description: 'If true, the Category is shown in the top and side menu.',
    }),
    StockKeepingUnitSelectionMode: t.String({
      example: 'SPECIFICATION',
      title: 'StockKeepingUnitSelectionMode',
      description: 'Defines how the SKU will be exhibited',
    }),
    Title: t.String({
      example: 'Home Appliances',
      title: 'Title',
      description: 'Text used in title tag for Category page.',
    }),
  }),
  postApiCatalogPvtCollectionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtCollectionBody: t.Object(
    {
      DateFrom: t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateFrom',
        description: 'Initial value date for the Collection.',
      }),
      DateTo: t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateTo',
        description: 'Final value date for the Collection.',
      }),
      Highlight: t.Boolean({
        example: false,
        title: 'Highlight',
        description: 'Defines if the Collection is highlighted or not.',
      }),
      Name: t.String({ example: 'Test', title: 'Name', description: 'Collection Name.' }),
      Searchable: t.Boolean({
        example: true,
        title: 'Searchable',
        description: 'Defines if the Collection is searchable or not.',
      }),
    },
    { title: 'Resquest body' },
  ),
  postApiCatalogPvtCollectionResponse200: t.Object({
    DateFrom: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateFrom',
        description: 'Initial value date for the Collection.',
      }),
    ),
    DateTo: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateTo',
        description: 'Final value date for the Collection.',
      }),
    ),
    Description: t.Optional(
      t.Union([
        t.String({
          example: 'Winter outfits.',
          title: 'Description',
          description: 'Collection description.',
        }),
        t.Null(),
      ]),
    ),
    Highlight: t.Optional(
      t.Boolean({
        example: false,
        title: 'Highlight',
        description: 'Defines if the Collection is highlighted or not.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'Id',
        description: 'Collection ID.',
      }),
    ),
    Name: t.Optional(t.String({ example: 'Test', title: 'Name', description: 'Collection Name.' })),
    Searchable: t.Optional(
      t.Boolean({
        example: true,
        title: 'Searchable',
        description: 'Defines if the Collection is searchable or not.',
      }),
    ),
    TotalProducts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'TotalProducts',
        description: 'Total quantity of products in the collection.',
      }),
    ),
    Type: t.Optional(
      t.String({ example: 'Manual', title: 'Type', description: 'Type of collection.' }),
    ),
  }),
  POSTCreateCollectionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  POSTCreateCollectionBody: t.Object(
    {
      DateFrom: t.String({
        example: '2020-11-26T15:23:00',
        title: 'DateFrom',
        description:
          'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
      }),
      DateTo: t.String({
        example: '2069-11-26T15:23:00',
        title: 'DateTo',
        description: 'Collection end date and time.',
      }),
      Description: t.String({
        example: 'HomeHalloween',
        title: 'Description',
        description:
          "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
      }),
      Highlight: t.Boolean({
        example: false,
        title: 'Highlight',
        description:
          'Option if you want the collection to highlight specific products using a tag.',
      }),
      Name: t.String({
        example: 'Halloween costumes',
        title: 'Name',
        description: "Collection's Name.",
      }),
      Searchable: t.Boolean({
        example: false,
        title: 'Searchable',
        description: 'Option making the collection searchable in the store.',
      }),
    },
    { title: 'Request body', description: '' },
  ),
  GETAllInactiveCollectionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GETImportfileexampleHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtCollectionByCollectionIdParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 151 }),
  }),
  getApiCatalogPvtCollectionByCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtCollectionByCollectionIdResponse200: t.Object({
    DateFrom: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateFrom',
        description: 'Initial value date for the Collection.',
      }),
    ),
    DateTo: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateTo',
        description: 'Final value date for the Collection.',
      }),
    ),
    Description: t.Optional(
      t.Union([
        t.String({
          example: 'Winter outfits.',
          title: 'Description',
          description: 'Collection description.',
        }),
        t.Null(),
      ]),
    ),
    Highlight: t.Optional(
      t.Boolean({
        example: false,
        title: 'Highlight',
        description: 'Defines if the Collection is highlighted or not.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'Id',
        description: 'Collection ID.',
      }),
    ),
    Name: t.Optional(t.String({ example: 'Test', title: 'Name', description: 'Collection Name.' })),
    Searchable: t.Optional(
      t.Boolean({
        example: true,
        title: 'Searchable',
        description: 'Defines if the Collection is searchable or not.',
      }),
    ),
    TotalProducts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'TotalProducts',
        description: 'Total quantity of products in the collection.',
      }),
    ),
    Type: t.Optional(
      t.String({ example: 'Manual', title: 'Type', description: 'Type of collection.' }),
    ),
  }),
  putApiCatalogPvtCollectionByCollectionIdParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 151 }),
  }),
  putApiCatalogPvtCollectionByCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtCollectionByCollectionIdBody: t.Object(
    {
      DateFrom: t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateFrom',
        description: 'Initial value date for the Collection.',
      }),
      DateTo: t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateTo',
        description: 'Final value date for the Collection.',
      }),
      Highlight: t.Boolean({
        example: false,
        title: 'Highlight',
        description: 'Defines if the Collection is highlighted or not',
      }),
      Name: t.String({ example: 'Test', title: 'Name', description: 'Collection Name.' }),
      Searchable: t.Boolean({
        example: true,
        title: 'Searchable',
        description: 'Defines if the Collection is searchable or not.',
      }),
    },
    { title: 'Resquest body' },
  ),
  putApiCatalogPvtCollectionByCollectionIdResponse200: t.Object({
    DateFrom: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateFrom',
        description: 'Initial value date for the Collection.',
      }),
    ),
    DateTo: t.Optional(
      t.String({
        example: '2017-09-27T10:47:00',
        title: 'DateTo',
        description: 'Final value date for the Collection.',
      }),
    ),
    Description: t.Optional(
      t.Union([
        t.String({
          example: 'Winter outfits.',
          title: 'Description',
          description: 'Collection description.',
        }),
        t.Null(),
      ]),
    ),
    Highlight: t.Optional(
      t.Boolean({
        example: false,
        title: 'Highlight',
        description: 'Defines if the Collection is highlighted or not.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'Id',
        description: 'Collection ID.',
      }),
    ),
    Name: t.Optional(t.String({ example: 'Test', title: 'Name', description: 'Collection Name.' })),
    Searchable: t.Optional(
      t.Boolean({
        example: true,
        title: 'Searchable',
        description: 'Defines if the Collection is searchable or not.',
      }),
    ),
    TotalProducts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        title: 'TotalProducts',
        description: 'Total quantity of products in the collection.',
      }),
    ),
    Type: t.Optional(
      t.String({ example: 'Manual', title: 'Type', description: 'Type of collection.' }),
    ),
  }),
  deleteApiCatalogPvtCollectionByCollectionIdParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 151 }),
  }),
  deleteApiCatalogPvtCollectionByCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtCollectionByCollectionIdPositionParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 151 }),
  }),
  postApiCatalogPvtCollectionByCollectionIdPositionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtCollectionByCollectionIdPositionBody: t.Object(
    {
      position: t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU position.' }),
      skuId: t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU ID.' }),
      subCollectionId: t.Integer({
        maximum: 9007199254740991,
        example: 17,
        description: 'Subcollection ID.',
      }),
    },
    { title: '' },
  ),
  GETProductsfromacollectionParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GETProductsfromacollectionQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 15 })),
    Filter: t.Optional(t.String({ example: 'Pre launch' })),
    Active: t.Optional(t.Boolean({ example: true })),
    Visible: t.Optional(t.Boolean({ example: true })),
    CategoryId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    BrandId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
    SupplierId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    SalesChannelId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    ReleaseFrom: t.Optional(t.String({ example: '2069-11-26T15:23:00' })),
    ReleaseTo: t.Optional(t.String({ example: '2069-11-26T15:23:00' })),
    SpecificationProduct: t.Optional(t.String({ example: 'M' })),
    SpecificationFieldId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 40 })),
  }),
  GETProductsfromacollectionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  POSTRemoveproductsbyimportfileParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  POSTRemoveproductsbyimportfileHeaders: t.Object({
    'content-type': t.String({ default: 'multipart/form-data' }),
    accept: t.String({ default: 'application/json' }),
  }),
  POSTRemoveproductsbyimportfileBody: t.Form({ file: t.Optional(t.Unknown()) }),
  POSTAddproductsbyimportfileParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  POSTAddproductsbyimportfileHeaders: t.Object({
    'content-type': t.String({ default: 'multipart/form-data' }),
    accept: t.String({ default: 'application/json' }),
  }),
  POSTAddproductsbyimportfileBody: t.Form({ file: t.Optional(t.Unknown()) }),
  getApiCatalogPvtCollectionByCollectionIdSubcollectionParams: t.Object({
    collectionId: t.Integer({ maximum: 9007199254740991, example: 151 }),
  }),
  getApiCatalogPvtCollectionByCollectionIdSubcollectionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtCollectionByCollectionIdSubcollectionResponse200: t.Array(
    t.Object({
      CollectionId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Collection ID.' }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Subcollection ID.' })),
      Name: t.Optional(t.String({ description: 'Subcollection Name.' })),
      PreSale: t.Optional(t.Boolean({ description: 'Defines if the collection is on PreSale.' })),
      Release: t.Optional(
        t.Boolean({ description: 'Defines if the collection is a new released one.' }),
      ),
      Type: t.Optional(
        t.String({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    }),
    { title: '' },
  ),
  postApiCatalogPvtProductHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtProductBody: t.Object({
    AdWordsRemarketingCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    BrandId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12121219,
        title: 'BrandId',
        description:
          'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
      }),
    ),
    BrandName: t.Optional(
      t.String({
        example: 'Sample Brand',
        description:
          'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
      }),
    ),
    CategoryId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2000090,
        title: 'CategoryId',
        description:
          'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
      }),
    ),
    CategoryPath: t.Optional(
      t.String({
        example: 'Mens/Clothing/T-Shirts',
        description:
          'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
      }),
    ),
    Description: t.Optional(
      t.String({
        example:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        title: 'Description',
        description: 'Product description.',
      }),
    ),
    DescriptionShort: t.Optional(
      t.String({
        example: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
        title: 'DescriptionShort',
        description:
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        title: 'Id',
        description:
          'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Activate (`true`) or inactivate (`false`) product.',
      }),
    ),
    IsVisible: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsVisible',
        description:
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
      }),
    ),
    KeyWords: t.Optional(
      t.String({
        example: 'Zoom,Stefan,Janoski',
        title: 'KeyWords',
        description:
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
      }),
    ),
    LinkId: t.Optional(
      t.String({
        example: 'stefan-janoski-canvas-varsity-red',
        title: 'LinkId',
        description:
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
      }),
    ),
    LomadeeCampaignCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    MetaTagDescription: t.Optional(
      t.String({
        example:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        title: 'MetaTagDescription',
        description:
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
      }),
    ),
    Name: t.String({
      example: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
      title: 'Name',
      description: "Product's name. Limited to 150 characters.",
    }),
    RefId: t.Optional(
      t.String({ example: 'sr_1_90', title: 'RefId', description: 'Product Reference Code.' }),
    ),
    ReleaseDate: t.Optional(
      t.String({
        example: '2019-01-01T00:00:00',
        title: 'ReleaseDate',
        description:
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
      }),
    ),
    Score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Score',
        description: 'Value used to set the priority on the search result page.',
      }),
    ),
    ShowWithoutStock: t.Optional(
      t.Boolean({
        example: true,
        title: 'ShowWithoutStock',
        description:
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
      }),
    ),
    SupplierId: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, deprecated: true }), t.Null()]),
    ),
    TaxCode: t.Optional(
      t.String({
        example: '12345',
        title: 'TaxCode',
        description: 'Product tax code, used for tax calculation.',
      }),
    ),
    Title: t.Optional(
      t.String({
        example: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
        title: 'Title',
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
      }),
    ),
  }),
  postApiCatalogPvtProductResponse200: t.Object(
    {
      AdWordsRemarketingCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      BrandId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: t.Optional(t.String({ description: 'Product description.' })),
      DescriptionShort: t.Optional(
        t.String({
          title: 'DescriptionShort',
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Activate (`true`) or inactivate (`false`) product.' }),
      ),
      IsVisible: t.Optional(
        t.Boolean({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: t.Optional(
        t.String({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: t.Optional(
        t.String({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      MetaTagDescription: t.Optional(
        t.String({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        }),
      ),
      Name: t.Optional(t.String({ description: "Product's name. Limited to 150 characters." })),
      RefId: t.Optional(t.String({ description: 'Product Reference Code.' })),
      ReleaseDate: t.Optional(
        t.String({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Value used to set the priority on the search result page.',
        }),
      ),
      ShowWithoutStock: t.Optional(
        t.Boolean({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991, deprecated: true }), t.Null()]),
      ),
      TaxCode: t.Optional(
        t.String({ description: 'Product tax  code, used for tax calculation.' }),
      ),
      Title: t.Optional(
        t.String({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    },
    {
      example: {
        AdWordsRemarketingCode: '',
        BrandId: 12121219,
        CategoryId: 2000090,
        DepartmentId: 2000089,
        Description:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
        Id: 42,
        IsActive: true,
        IsVisible: true,
        KeyWords: 'Zoom,Stefan,Janoski',
        LinkId: 'stefan-janoski-canvas-varsity-red',
        LomadeeCampaignCode: '',
        MetaTagDescription:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
        RefId: 'sr_1_90',
        ReleaseDate: '2020-01-01T00:00:00',
        Score: 1,
        ShowWithoutStock: true,
        SupplierId: 1,
        TaxCode: '',
        Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
      },
    },
  ),
  GetProductbyidParams: t.Object({ productId: t.String() }),
  GetProductbyidHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductbyidResponse200: t.Object(
    {
      AdWordsRemarketingCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      BrandId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: t.Optional(t.String({ description: 'Product description.' })),
      DescriptionShort: t.Optional(
        t.String({
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Activate (`true`) or inactivate (`false`) product.' }),
      ),
      IsVisible: t.Optional(
        t.Boolean({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: t.Optional(
        t.String({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: t.Optional(
        t.String({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      MetaTagDescription: t.Optional(
        t.String({
          description:
            'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        }),
      ),
      Name: t.Optional(t.String({ description: "Product's name. Limited to 150 characters." })),
      RefId: t.Optional(t.String({ description: 'Product Reference Code.' })),
      ReleaseDate: t.Optional(
        t.String({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Value used to set the priority on the search result page.',
        }),
      ),
      ShowWithoutStock: t.Optional(
        t.Boolean({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991, deprecated: true }), t.Null()]),
      ),
      TaxCode: t.Optional(t.String({ description: 'Product tax code, used for tax calculation.' })),
      Title: t.Optional(
        t.String({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    },
    {
      example: {
        AdWordsRemarketingCode: '',
        BrandId: 12121219,
        CategoryId: 2000090,
        DepartmentId: 2000089,
        Description:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
        Id: 42,
        IsActive: true,
        IsVisible: true,
        KeyWords: 'Zoom,Stefan,Janoski',
        LinkId: 'stefan-janoski-canvas-varsity-red',
        LomadeeCampaignCode: '',
        MetaTagDescription:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
        RefId: 'sr_1_90',
        ReleaseDate: '2020-01-01T00:00:00',
        Score: 1,
        ShowWithoutStock: true,
        SupplierId: 1,
        TaxCode: '',
        Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
      },
    },
  ),
  putApiCatalogPvtProductByProductIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtProductByProductIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtProductByProductIdBody: t.Object({
    AdWordsRemarketingCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    BrandId: t.Integer({
      maximum: 9007199254740991,
      example: 12121219,
      title: 'BrandId',
      description: 'Brand ID associated with this product.',
    }),
    CategoryId: t.Integer({
      maximum: 9007199254740991,
      example: 2000090,
      title: 'CategoryId',
      description: 'Category ID associated with this product.',
    }),
    DepartmentId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2000089,
        title: 'DepartmentId',
        description: "Department ID according to the product's category.",
      }),
    ),
    Description: t.Optional(
      t.String({
        example:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        title: 'Description',
        description: 'Product description.',
      }),
    ),
    DescriptionShort: t.Optional(
      t.String({
        example: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
        title: 'DescriptionShort',
        description:
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Activate (`true`) or inactivate (`false`) product.',
      }),
    ),
    IsVisible: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsVisible',
        description:
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
      }),
    ),
    KeyWords: t.Optional(
      t.String({
        example: 'Zoom,Stefan,Janoski',
        title: 'KeyWords',
        description:
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
      }),
    ),
    LinkId: t.Optional(
      t.String({
        example: 'stefan-janoski-canvas-varsity-red',
        title: 'LinkId',
        description:
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
      }),
    ),
    LomadeeCampaignCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    MetaTagDescription: t.Optional(
      t.String({
        example:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        title: 'MetaTagDescription',
        description:
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
      }),
    ),
    Name: t.String({
      example: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
      title: 'Name',
      description: "Product's name. Limited to 150 characters.",
    }),
    RefId: t.Optional(
      t.String({ example: 'sr_1_90', title: 'RefId', description: 'Product Reference Code.' }),
    ),
    ReleaseDate: t.Optional(
      t.String({
        example: '2019-01-01T00:00:00',
        title: 'ReleaseDate',
        description:
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
      }),
    ),
    Score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Score',
        description: 'Value used to set the priority on the search result page.',
      }),
    ),
    ShowWithoutStock: t.Optional(
      t.Boolean({
        example: true,
        title: 'ShowWithoutStock',
        description:
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
      }),
    ),
    SupplierId: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, deprecated: true }), t.Null()]),
    ),
    TaxCode: t.Optional(
      t.String({
        example: '12345',
        title: 'TaxCode',
        description: 'Product tax code, used for tax calculation.',
      }),
    ),
    Title: t.Optional(
      t.String({
        example: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
        title: 'Title',
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
      }),
    ),
  }),
  putApiCatalogPvtProductByProductIdResponse200: t.Object(
    {
      AdWordsRemarketingCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      BrandId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Brand ID associated with this product.',
        }),
      ),
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Category ID associated with this product.',
        }),
      ),
      DepartmentId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Department ID according to the product's category.",
        }),
      ),
      Description: t.Optional(t.String({ description: 'Product description.' })),
      DescriptionShort: t.Optional(
        t.String({
          title: 'DescriptionShort',
          description:
            'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Activate (`true`) or inactivate (`false`) product.' }),
      ),
      IsVisible: t.Optional(
        t.Boolean({
          description:
            'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        }),
      ),
      KeyWords: t.Optional(
        t.String({
          description:
            'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        }),
      ),
      LinkId: t.Optional(
        t.String({
          description:
            "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        }),
      ),
      LomadeeCampaignCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      MetaTagDescription: t.Optional(
        t.String({
          description:
            "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
        }),
      ),
      Name: t.Optional(t.String({ description: "Product's name. Limited to 150 characters." })),
      RefId: t.Optional(t.String({ description: 'Product Reference Code.' })),
      ReleaseDate: t.Optional(
        t.String({
          description:
            'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        }),
      ),
      Score: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Value used to set the priority on the search result page.',
        }),
      ),
      ShowWithoutStock: t.Optional(
        t.Boolean({
          description:
            'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        }),
      ),
      SupplierId: t.Optional(
        t.Union([t.Integer({ maximum: 9007199254740991, deprecated: true }), t.Null()]),
      ),
      TaxCode: t.Optional(
        t.String({ description: 'Product tax  code, used for tax calculation.' }),
      ),
      Title: t.Optional(
        t.String({
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    },
    {
      example: {
        AdWordsRemarketingCode: '',
        BrandId: 12121219,
        CategoryId: 2000090,
        DepartmentId: 2000089,
        Description:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
        Id: 42,
        IsActive: true,
        IsVisible: true,
        KeyWords: 'Zoom,Stefan,Janoski',
        LinkId: 'stefan-janoski-canvas-varsity-red',
        LomadeeCampaignCode: '',
        MetaTagDescription:
          "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
        Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
        RefId: 'sr_1_90',
        ReleaseDate: '2020-01-01T00:00:00',
        Score: 1,
        ShowWithoutStock: true,
        SupplierId: 1,
        TaxCode: '',
        Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
      },
    },
  ),
  getApiCatalogPvtProductByProductIdSalespolicyParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtProductByProductIdSalespolicyHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtProductByProductIdSalespolicyResponse200: t.Array(
    t.Object(
      {
        ProductId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Product’s unique numerical identifier.',
          }),
        ),
        StoreId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: "Trade policy's unique numerical identifier.",
          }),
        ),
      },
      { description: 'Object containing the Product ID and the Trade Policy ID.' },
    ),
  ),
  postApiCatalogPvtProductByProductIdSalespolicyByTradepolicyIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    tradepolicyId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtProductByProductIdSalespolicyByTradepolicyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtProductByProductIdSalespolicyByTradepolicyIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    tradepolicyId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtProductByProductIdSalespolicyByTradepolicyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtProductByProductIdSimilarcategoryParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtProductByProductIdSimilarcategoryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtProductByProductIdSimilarcategoryResponse200: t.Array(
    t.Object(
      {
        CategoryId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 20,
            description: 'Similar Category ID.',
          }),
        ),
        ProductId: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: 'Product ID.' }),
        ),
      },
      { description: 'Object containing Product ID and Similar Category ID.' },
    ),
    { description: 'Array of objects with similar category information.' },
  ),
  postApiCatalogPvtProductByProductIdSimilarcategoryByCategoryIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    categoryId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtProductByProductIdSimilarcategoryByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtProductByProductIdSimilarcategoryByCategoryIdResponse200: t.Object(
    {
      ProductId: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'Product ID.' }),
      ),
      StoreId: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'Trade Policy ID.' }),
      ),
    },
    { description: 'Object containing information related to the similar category.' },
  ),
  deleteApiCatalogPvtProductByProductIdSimilarcategoryByCategoryIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    categoryId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtProductByProductIdSimilarcategoryByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductSpecificationbyProductIDParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetProductSpecificationbyProductIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductSpecificationbyProductIDResponse200: t.Array(
    t.Object(
      {
        FieldId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' }),
        ),
        FieldValueId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Current specification value ID.' }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
          }),
        ),
        ProductId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
        Text: t.Optional(t.String({ description: 'Current specification value text.' })),
      },
      { description: 'Object with the product specification information.' },
    ),
    {
      example: [
        { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
        { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
      ],
      title: '',
    },
  ),
  postApiCatalogPvtProductByProductIdSpecificationParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtProductByProductIdSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtProductByProductIdSpecificationBody: t.Object({
    FieldId: t.Integer({
      maximum: 9007199254740991,
      example: 19,
      title: 'Fieldid',
      description: 'Specification ID.',
    }),
    FieldValueId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12,
        title: 'Fieldvalueid',
        description:
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
      }),
    ),
    Text: t.Optional(
      t.String({
        example: 'Metal',
        title: 'Text',
        description:
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
      }),
    ),
  }),
  postApiCatalogPvtProductByProductIdSpecificationResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' }),
      ),
      FieldValueId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
        }),
      ),
      ProductId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
      Text: t.Optional(
        t.String({
          description:
            'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        }),
      ),
    },
    { example: { FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }, title: '' },
  ),
  DeleteAllProductSpecificationsParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  DeleteAllProductSpecificationsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteaProductSpecificationParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    specificationId: t.Integer({ maximum: 9007199254740991, example: 7 }),
  }),
  DeleteaProductSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtProductByProductIdSpecificationvalueParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtProductByProductIdSpecificationvalueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtProductByProductIdSpecificationvalueBody: t.Object(
    {
      FieldName: t.String({ example: 'Material', description: 'Specification name.' }),
      FieldValues: t.Array(t.String({ example: 'Cotton', description: 'Specification value.' }), {
        example: ['Cotton', 'Polyester'],
        description: 'Array of specification values.',
      }),
      GroupName: t.String({ example: 'Composition', description: 'Group name.' }),
      RootLevelSpecification: t.Boolean({
        example: true,
        description: 'Root level specification.',
      }),
    },
    {
      example: {
        FieldName: 'Material',
        FieldValues: ['Cotton', 'Polyester'],
        GroupName: 'Composition',
        RootLevelSpecification: true,
      },
      description: '',
    },
  ),
  putApiCatalogPvtProductByProductIdSpecificationvalueResponse200: t.Array(
    t.Object(
      {
        FieldId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' }),
        ),
        FieldValueId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Current specification value ID.' }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the association of the Product and the specification.',
          }),
        ),
        ProductId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
        Text: t.Optional(t.String({ description: 'Current specification value text.' })),
      },
      { description: 'Object with information of the specification.' },
    ),
    {
      example: [{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }],
      title: '',
      description: 'Array with information of all product specifications.',
    },
  ),
  postApiCatalogPvtSkuattachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuattachmentBody: t.Object(
    {
      AttachmentId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'AttachmentId',
        description: 'Attachment ID.',
      }),
      SkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuId',
        description: 'Unique identifier of an SKU.',
      }),
    },
    { title: 'Request body' },
  ),
  postApiCatalogPvtSkuattachmentResponse200: t.Object(
    {
      AttachmentId: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'Attachment ID.' }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 31,
          description: "Identifier of the SKU's association to the attachment.",
        }),
      ),
      SkuId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 7,
          description: 'Unique identifier of the SKU.',
        }),
      ),
    },
    {
      description:
        'Object containing information about the association between the SKU and the attachment.',
    },
  ),
  deleteApiCatalogPvtSkuattachmentQuery: t.Object({
    skuId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    attachmentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
  }),
  deleteApiCatalogPvtSkuattachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtSkuattachmentBySkuAttachmentAssociationIdParams: t.Object({
    skuAttachmentAssociationId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSkuattachmentBySkuAttachmentAssociationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateSKUComplementHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateSKUComplementBody: t.Object(
    {
      ComplementTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'ComplementTypeId',
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      }),
      ParentSkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'ParentSkuId',
        description: 'ID of the Parent SKU, where the Complement is inserted.',
      }),
      SkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuId',
        description: 'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
      }),
    },
    { example: { ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }, title: 'Request body' },
  ),
  GetSKUComplementbySKUComplementIDParams: t.Object({
    skuComplementId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetSKUComplementbySKUComplementIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteSKUComplementbySKUComplementIDParams: t.Object({
    skuComplementId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  DeleteSKUComplementbySKUComplementIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuserviceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuserviceBody: t.Object(
    {
      IsActive: t.Boolean({
        example: true,
        description: 'Defines if the SKU Service is active or not.',
      }),
      Name: t.String({
        example: 'Engraving',
        description: 'SKU Service Name. Maximum of 50 characters.',
      }),
      SkuId: t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU ID.' }),
      SkuServiceTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'SKU Service Type ID.',
      }),
      SkuServiceValueId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'SKU Service Value ID.',
      }),
      Text: t.String({
        example: 'Name engraving additional service.',
        description: 'Internal description of the SKU Service. Maximum of 100 characters.',
      }),
    },
    { title: 'Request body' },
  ),
  getApiCatalogPvtSkuserviceBySkuServiceIdParams: t.Object({
    skuServiceId: t.Integer({ maximum: 9007199254740991, example: 5 }),
  }),
  getApiCatalogPvtSkuserviceBySkuServiceIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSkuserviceBySkuServiceIdParams: t.Object({
    skuServiceId: t.Integer({ maximum: 9007199254740991, example: 5 }),
  }),
  putApiCatalogPvtSkuserviceBySkuServiceIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSkuserviceBySkuServiceIdBody: t.Object(
    {
      IsActive: t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Defines if the SKU Service is active or not.',
      }),
      Name: t.String({
        example: 'Test name',
        title: 'Name',
        description: 'SKU Service Name. Maximum of 50 characters.',
      }),
      SkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuId',
        description: 'SKU ID.',
      }),
      SkuServiceTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'SkuServiceTypeId',
        description: 'SKU Service Type ID.',
      }),
      SkuServiceValueId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuServiceValueId',
        description: 'SKU Service Value ID.',
      }),
      Text: t.String({
        example: 'Text',
        title: 'Text',
        description: 'Internal description for the SKU Service. Maximum of 100 characters.',
      }),
    },
    { title: 'Request body' },
  ),
  deleteApiCatalogPvtSkuserviceBySkuServiceIdParams: t.Object({
    skuServiceId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSkuserviceBySkuServiceIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuservicetypeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSkuservicetypeBySkuServiceTypeIdParams: t.Object({
    skuServiceTypeId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtSkuservicetypeBySkuServiceTypeIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSkuservicetypeBySkuServiceTypeIdParams: t.Object({
    skuServiceTypeId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtSkuservicetypeBySkuServiceTypeIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtSkuservicetypeBySkuServiceTypeIdParams: t.Object({
    skuServiceTypeId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSkuservicetypeBySkuServiceTypeIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuservicetypeattachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuservicetypeattachmentBody: t.Object(
    {
      AttachmentId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'AttachmentId',
        description: 'Attachment ID.',
      }),
      SkuServiceTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuServiceTypeId',
        description: 'An explanation about the purpose of this instance.',
      }),
    },
    { title: 'Request body' },
  ),
  postApiCatalogPvtSkuservicetypeattachmentResponse200: t.Object({
    AttachmentId: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Attachment ID.' }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'SKU Service Type Attachment association ID.',
      }),
    ),
    SkuServiceTypeId: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'SKU Service Type ID.' }),
    ),
  }),
  deleteApiCatalogPvtSkuservicetypeattachmentQuery: t.Object({
    attachmentId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    skuServiceTypeId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  deleteApiCatalogPvtSkuservicetypeattachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtSkuservicetypeattachmentBySkuServiceTypeAttachmentIdParams: t.Object({
    skuServiceTypeAttachmentId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSkuservicetypeattachmentBySkuServiceTypeAttachmentIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSkuservicevalueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSkuservicevalueBySkuServiceValueIdParams: t.Object({
    skuServiceValueId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtSkuservicevalueBySkuServiceValueIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSkuservicevalueBySkuServiceValueIdParams: t.Object({
    skuServiceValueId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtSkuservicevalueBySkuServiceValueIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtSkuservicevalueBySkuServiceValueIdParams: t.Object({
    skuServiceValueId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSkuservicevalueBySkuServiceValueIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSpecificationBody: t.Object({
    CategoryId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CategoryId',
        description: 'Category ID associated with this specification.',
      }),
    ),
    DefaultValue: t.Optional(
      t.String({
        example: 'Cotton',
        title: 'DefaultValue',
        description: 'Specification default value.',
      }),
    ),
    Description: t.Optional(
      t.Union([t.String({ example: 'Composition of the product.', deprecated: true }), t.Null()]),
    ),
    FieldGroupId: t.Integer({
      maximum: 9007199254740991,
      example: 22,
      title: 'FieldGroupId',
      description: 'ID of the group of specifications that contains the new specification.',
    }),
    FieldTypeId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      title: 'FieldTypeId',
      description:
        'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
    }),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Enable (`true`) or disable (`false`) specification.',
      }),
    ),
    IsFilter: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsFilter',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
      }),
    ),
    IsOnProductDetails: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsOnProductDetails',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
      }),
    ),
    IsRequired: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsRequired',
        description: 'Makes the specification mandatory (`true`) or optional (`false`).',
      }),
    ),
    IsSideMenuLinkActive: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsSideMenuLinkActive',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
      }),
    ),
    IsStockKeepingUnit: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsStockKeepingUnit',
        description:
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
      }),
    ),
    IsTopMenuLinkActive: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsTopMenuLinkActive',
        description:
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
      }),
    ),
    IsWizard: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
    Name: t.String({ example: 'Material', title: 'Name', description: 'Specification name.' }),
    Position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description:
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
      }),
    ),
  }),
  postApiCatalogPvtSpecificationResponse200: t.Object(
    {
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Category ID associated with this specification.',
        }),
      ),
      DefaultValue: t.Optional(t.String({ description: 'Specification default value.' })),
      Description: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
      FieldGroupId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldTypeId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          title: 'The FieldTypeId schema',
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' })),
      IsActive: t.Optional(
        t.Boolean({ description: 'Enable (`true`) or disable (`false`) specification.' }),
      ),
      IsFilter: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: t.Optional(
        t.Boolean({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: t.Optional(
        t.Boolean({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
      Name: t.Optional(t.String({ description: 'Specification name.' })),
      Position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    },
    { title: '' },
  ),
  getApiCatalogPvtSpecificationNonstructuredQuery: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtSpecificationNonstructuredHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationNonstructuredResponse200: t.Array(
    t.Object({
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1010,
          title: 'Id',
          description: 'Non Structured Specification’s unique numerical identifier.',
        }),
      ),
      SkuId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 310119072,
          title: 'SkuId',
          description: "SKU's unique numerical identifier.",
        }),
      ),
      SpecificationName: t.Optional(
        t.String({
          example: 'size',
          title: 'SpecificationName',
          description: 'Name of the Non Structured Specification.',
        }),
      ),
      SpecificationValue: t.Optional(
        t.String({
          example: 'Small',
          title: 'SpecificationValue',
          description: 'Value of the Non Structured Specification.',
        }),
      ),
    }),
  ),
  deleteApiCatalogPvtSpecificationNonstructuredQuery: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSpecificationNonstructuredHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationNonstructuredByIdParams: t.Object({
    Id: t.Integer({ maximum: 9007199254740991, example: 1010 }),
  }),
  getApiCatalogPvtSpecificationNonstructuredByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationNonstructuredByIdResponse200: t.Array(
    t.Object({
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1010,
          title: 'Id',
          description: 'Non Structured Specification’s unique numerical identifier.',
        }),
      ),
      SkuId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 310119072,
          title: 'SkuId',
          description: "SKU's unique numerical identifier.",
        }),
      ),
      SpecificationName: t.Optional(
        t.String({
          example: 'size',
          title: 'SpecificationName',
          description: 'Name of the Non Structured Specification.',
        }),
      ),
      SpecificationValue: t.Optional(
        t.String({
          example: 'Small',
          title: 'SpecificationValue',
          description: 'Value of the Non Structured Specification.',
        }),
      ),
    }),
  ),
  deleteApiCatalogPvtSpecificationNonstructuredByIdParams: t.Object({
    Id: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSpecificationNonstructuredByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationBySpecificationIdParams: t.Object({
    specificationId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtSpecificationBySpecificationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationBySpecificationIdResponse200: t.Object(
    {
      CategoryId: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'CategoryId',
        description: 'Specification Category ID.',
      }),
      DefaultValue: t.Union([
        t.String({
          example: '',
          title: 'DefaultValue',
          description: 'Specification Default Value.',
        }),
        t.Null(),
      ]),
      Description: t.String({
        example: '',
        title: 'Description',
        description: 'Specification Description.',
      }),
      FieldGroupId: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'FieldGroupId',
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
      }),
      FieldTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'FieldTypeId',
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      }),
      Id: t.Integer({
        maximum: 9007199254740991,
        example: 32,
        title: 'Id',
        description: 'Created Specification’s ID.',
      }),
      IsActive: t.Boolean({
        example: false,
        title: 'IsActive',
        description: 'Defines if the Specification is active or not.',
      }),
      IsFilter: t.Boolean({
        example: false,
        title: 'IsFilter',
        description: 'Defines if the Specification can be used as a Filter.',
      }),
      IsOnProductDetails: t.Boolean({
        example: false,
        title: 'IsOnProductDetails',
        description:
          'Defines if the Specification will be shown on the Product screen in the specification area.',
      }),
      IsRequired: t.Boolean({
        example: false,
        title: 'IsRequired',
        description: 'Defines if the Specification is required or not.',
      }),
      IsSideMenuLinkActive: t.Boolean({
        example: false,
        title: 'IsSideMenuLinkActive',
        description: 'Defines if the Specification is shown in the side menu.',
      }),
      IsStockKeepingUnit: t.Boolean({
        example: false,
        title: 'IsStockKeepingUnit',
        description: 'Defines if the Specification is applied to a specific SKU.',
      }),
      IsTopMenuLinkActive: t.Boolean({
        example: false,
        title: 'IsTopMenuLinkActive',
        description: 'Defines if the Specification is shown in the main menu of the site.',
      }),
      IsWizard: t.Boolean({
        example: false,
        title: 'IsWizard',
        description: 'Deprecated',
        deprecated: true,
      }),
      Name: t.String({ example: '', title: 'Name', description: 'Specification Name.' }),
      Position: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'Position',
        description:
          "The current Specification's position in comparison to the other Specifications.",
      }),
    },
    { title: 'Request body' },
  ),
  putApiCatalogPvtSpecificationBySpecificationIdParams: t.Object({
    specificationId: t.Integer({ maximum: 9007199254740991, example: 88 }),
  }),
  putApiCatalogPvtSpecificationBySpecificationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSpecificationBySpecificationIdBody: t.Object(
    {
      CategoryId: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'CategoryId',
        description: 'Specification Category ID.',
      }),
      DefaultValue: t.String({
        example: 'Leather',
        title: 'DefaultValue',
        description: 'Specification Default Value.',
      }),
      Description: t.String({
        example: 'Composition of the product.',
        title: 'Description',
        description: 'Specification Description.',
      }),
      FieldGroupId: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'FieldGroupId',
        description:
          'Numerical ID of the Group of Specifications that contains the new Specification.',
      }),
      FieldTypeId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'FieldTypeId',
        description:
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
      }),
      IsActive: t.Boolean({
        example: false,
        title: 'IsActive',
        description: 'Defines if the Specification is active or not.',
      }),
      IsFilter: t.Boolean({
        example: false,
        title: 'IsFilter',
        description: 'Defines if the Specification can be used as a Filter.',
      }),
      IsOnProductDetails: t.Boolean({
        example: false,
        title: 'IsOnProductDetails',
        description:
          'Defines if the Specification will be  shown on the Product screen in the specification area.',
      }),
      IsRequired: t.Boolean({
        example: false,
        title: 'IsRequired',
        description: 'Defines if the Specification is required or not.',
      }),
      IsSideMenuLinkActive: t.Boolean({
        example: false,
        title: 'IsSideMenuLinkActive',
        description: 'Defines if the Specification is shown in the side menu.',
      }),
      IsStockKeepingUnit: t.Boolean({
        example: false,
        title: 'IsStockKeepingUnit',
        description: 'Defines if the Specification is applied to a specific SKU.',
      }),
      IsTopMenuLinkActive: t.Boolean({
        example: false,
        title: 'IsTopMenuLinkActive',
        description: 'Defines if the Specification is shown in the main menu of the site.',
      }),
      IsWizard: t.Boolean({
        example: false,
        title: 'IsWizard',
        description: 'Deprecated',
        deprecated: true,
      }),
      Name: t.String({ example: 'Material', title: 'Name', description: 'Specification Name.' }),
      Position: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description:
          "The current Specification's position in comparison to the other Specifications.",
      }),
    },
    { title: 'Request body' },
  ),
  putApiCatalogPvtSpecificationBySpecificationIdResponse200: t.Object(
    {
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Category ID associated with this specification.',
        }),
      ),
      DefaultValue: t.Optional(t.String({ description: 'Specification default value.' })),
      Description: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
      FieldGroupId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldTypeId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          title: 'The FieldTypeId schema',
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' })),
      IsActive: t.Optional(
        t.Boolean({ description: 'Enable (`true`) or disable (`false`) specification.' }),
      ),
      IsFilter: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: t.Optional(
        t.Boolean({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: t.Optional(
        t.Boolean({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
      Name: t.Optional(t.String({ description: 'Specification name.' })),
      Position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    },
    { title: '' },
  ),
  SpecificationGroupInsert2Headers: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationGroupInsert2Response200: t.Object(
    {
      CategoryId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Category ID.',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Group ID.',
        }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Group Name.' })),
      Position: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
        }),
      ),
    },
    { title: '' },
  ),
  putApiCatalogPvtSpecificationgroupByGroupIdParams: t.Object({
    groupId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtSpecificationgroupByGroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSpecificationgroupByGroupIdBody: t.Object(
    {
      CategoryId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CategoryId',
        description: 'Category ID where the Specification Group is contained.',
      }),
      Id: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 24,
        description: 'Specification Group ID.',
      }),
      Name: t.String({ example: 'Sizes', title: 'Name', description: 'Specification Group Name.' }),
      Position: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description: 'Specification Group Position.',
      }),
    },
    { title: 'Request body' },
  ),
  putApiCatalogPvtSpecificationgroupByGroupIdResponse200: t.Object({
    CategoryId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CategoryId',
        description: 'Category ID where the Specification Group is contained.',
      }),
    ),
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 24,
        description: 'Specification Group ID.',
      }),
    ),
    Name: t.Optional(
      t.String({ example: 'Sizes', title: 'Name', description: 'Specification Group Name.' }),
    ),
    Position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description: 'Specification Group Position.',
      }),
    ),
  }),
  postApiCatalogPvtSpecificationvalueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSpecificationvalueBody: t.Object({
    FieldId: t.Integer({
      maximum: 9007199254740991,
      example: 193,
      title: 'FieldId',
      description: 'Specification ID associated with this specification value.',
    }),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Enable (`true`) or disable (`false`) specification value.',
      }),
    ),
    Name: t.String({ example: 'Metal', title: 'Name', description: 'Specification Value name.' }),
    Position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
      }),
    ),
    Text: t.Optional(
      t.Union([t.String({ description: 'Specification Value Text.', deprecated: true }), t.Null()]),
    ),
  }),
  postApiCatalogPvtSpecificationvalueResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Specification ID associated with this specification value.',
        }),
      ),
      FieldValueId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification value ID.' }),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Enable (`true`) or disable (`false`) specification value.' }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Value name.' })),
      Position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        }),
      ),
      Text: t.Optional(
        t.Union([
          t.String({ description: 'Specification Value Text.', deprecated: true }),
          t.Null(),
        ]),
      ),
    },
    { title: '' },
  ),
  getApiCatalogPvtSpecificationvalueBySpecificationValueIdParams: t.Object({
    specificationValueId: t.Integer({ maximum: 9007199254740991, example: 143 }),
  }),
  getApiCatalogPvtSpecificationvalueBySpecificationValueIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSpecificationvalueBySpecificationValueIdResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      ),
      FieldValueId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Field Value Name.' })),
      Position: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: t.Optional(t.String({ description: 'Specification Field Value Description.' })),
    },
    { title: '' },
  ),
  putApiCatalogPvtSpecificationvalueBySpecificationValueIdParams: t.Object({
    specificationValueId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtSpecificationvalueBySpecificationValueIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSpecificationvalueBySpecificationValueIdBody: t.Object({
    FieldId: t.Integer({
      maximum: 9007199254740991,
      example: 193,
      title: 'FieldId',
      description: 'Specification ID associated with this specification value.',
    }),
    IsActive: t.Optional(
      t.Boolean({
        example: true,
        title: 'IsActive',
        description: 'Enable (`true`) or disable (`false`) specification value.',
      }),
    ),
    Name: t.String({ example: 'Metal', title: 'Name', description: 'Specification Value name.' }),
    Position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Position',
        description:
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
      }),
    ),
    Text: t.Optional(
      t.Union([t.String({ description: 'Specification Value Text.', deprecated: true }), t.Null()]),
    ),
  }),
  putApiCatalogPvtSpecificationvalueBySpecificationValueIdResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Specification ID associated with this specification value.',
        }),
      ),
      FieldValueId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification value ID.' }),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Enable (`true`) or disable (`false`) specification value.' }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Value name.' })),
      Position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        }),
      ),
      Text: t.Optional(
        t.Union([
          t.String({ description: 'Specification Value Text.', deprecated: true }),
          t.Null(),
        ]),
      ),
    },
    { title: '' },
  ),
  getApiCatalogPvtStockkeepingunitQuery: t.Object({ refId: t.String({ example: '1' }) }),
  getApiCatalogPvtStockkeepingunitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitResponse200: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Commercial Condition ID.' }),
    ),
    CreationDate: t.Optional(t.String({ description: 'SKU Creation Date.' })),
    CubicWeight: t.Optional(
      t.Number({
        description:
          '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ description: 'SKU Height.' })),
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
    IsActive: t.Optional(
      t.Boolean({ description: 'Defines if the SKU is active (`true`) or not (`false`).' }),
    ),
    IsKit: t.Optional(
      t.Boolean({ description: 'Shows if the SKU is a Kit (`true`) or not (`false`).' }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({ description: 'Defines if Kit components can be sold apart.' }),
    ),
    Length: t.Optional(t.Number({ description: 'SKU Length.' })),
    ManufacturerCode: t.Optional(t.String({ description: 'Manufacturer Code.' })),
    MeasurementUnit: t.Optional(t.String({ description: 'Measurement Unit.' })),
    ModalType: t.Optional(
      t.Union([
        t.String({
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(t.String({ description: 'SKU Name.' })),
    PackagedHeight: t.Optional(t.Number({ description: 'Packaged Height.' })),
    PackagedLength: t.Optional(t.Number({ description: 'Packaged Length.' })),
    PackagedWeightKg: t.Optional(
      t.Number({
        description:
          'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    PackagedWidth: t.Optional(t.Number({ description: 'Packaged Width.' })),
    ProductId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
    RefId: t.Optional(t.String({ description: 'SKU RefId.' })),
    RewardValue: t.Optional(
      t.Number({
        description: 'Defines the value of the reward for clients who purchase the SKU.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(t.Union([t.String({ description: 'Video URLs.' }), t.Null()])),
    WeightKg: t.Optional(
      t.Number({
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ description: 'SKU Width.' })),
  }),
  postApiCatalogPvtStockkeepingunitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitBody: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        example: true,
        title: 'ActivateIfPossible',
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CommercialConditionId',
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      }),
    ),
    CreationDate: t.Optional(
      t.String({
        example: '2020-01-25T15:51:29.2614605',
        title: 'CreationDate',
        description: "Date and time of the SKU's creation.",
      }),
    ),
    CubicWeight: t.Optional(
      t.Number({
        example: 0.1667,
        title: 'CubicWeight',
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    Ean: t.Optional(
      t.String({
        example: '8949461894984',
        title: 'Ean',
        description:
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          example: null,
          title: 'EstimatedDateArrival',
          description:
            'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ example: 1, title: 'Height', description: 'SKU real height.' })),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Id',
        description:
          'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsActive',
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
      }),
    ),
    IsKit: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsKit',
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({
        example: false,
        title: 'KitItensSellApart',
        description: 'Defines if Kit components can be sold apart.',
      }),
    ),
    Length: t.Optional(t.Number({ example: 1, title: 'Length', description: 'SKU real length.' })),
    ManufacturerCode: t.Optional(
      t.String({
        example: '123',
        title: 'ManufacturerCode',
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      }),
    ),
    MeasurementUnit: t.Optional(
      t.String({
        example: 'un',
        title: 'MeasurementUnit',
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          example: null,
          title: 'ModalType',
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.String({
      example: 'Size 10',
      title: 'Name',
      description:
        'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
    }),
    PackagedHeight: t.Number({
      example: 10,
      title: 'PackagedHeight',
      description: 'Height used for shipping calculation.',
    }),
    PackagedLength: t.Number({
      example: 10,
      title: 'PackagedLength',
      description: 'Length used for shipping calculation.',
    }),
    PackagedWeightKg: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      title: 'PackagedWeightKg',
      description:
        'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
    }),
    PackagedWidth: t.Number({
      example: 10,
      title: 'PackagedWidth',
      description: 'Width used for shipping calculation.',
    }),
    ProductId: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      title: 'ProductId',
      description: 'ID of the Product associated with this SKU.',
    }),
    RefId: t.Optional(
      t.String({
        example: 'B096QW8Y8Z',
        title: 'RefId',
        description:
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
      }),
    ),
    RewardValue: t.Optional(
      t.Number({
        example: 1,
        title: 'RewardValue',
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        example: 2,
        title: 'UnitMultiplier',
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(
      t.Array(t.String({ example: 'https://www.youtube.com/', title: '', description: 'URL' }), {
        example: ['https://www.youtube.com/'],
        title: 'Videos',
        description: 'Videos URLs',
      }),
    ),
    WeightKg: t.Optional(
      t.Number({
        example: 1,
        title: 'WeightKg',
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ example: 1, title: 'Width', description: 'SKU real width.' })),
  }),
  postApiCatalogPvtStockkeepingunitResponse200: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        title: 'ActivateIfPossible',
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'CommercialConditionId',
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      }),
    ),
    CreationDate: t.Optional(
      t.String({ title: 'CreationDate', description: "Date and time of the SKU's creation." }),
    ),
    CubicWeight: t.Optional(
      t.Number({
        title: 'CubicWeight',
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    Ean: t.Optional(
      t.String({
        title: 'Ean',
        description:
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          title: 'EstimatedDateArrival',
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ title: 'Height', description: 'SKU real height.' })),
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU unique identifier.' })),
    IsActive: t.Optional(
      t.Boolean({
        title: 'IsActive',
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
      }),
    ),
    IsKit: t.Optional(
      t.Boolean({
        title: 'IsKit',
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({
        title: 'KitItensSellApart',
        description: 'Defines if Kit components can be sold apart.',
      }),
    ),
    Length: t.Optional(t.Number({ title: 'Length', description: 'SKU real length.' })),
    ManufacturerCode: t.Optional(
      t.String({
        title: 'ManufacturerCode',
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      }),
    ),
    MeasurementUnit: t.Optional(
      t.String({
        example: 'un',
        title: 'MeasurementUnit',
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          title: 'ModalType',
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.String({
        title: 'Name',
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      }),
    ),
    PackagedHeight: t.Optional(
      t.Number({ title: 'PackagedHeight', description: 'Height used for shipping calculation.' }),
    ),
    PackagedLength: t.Optional(
      t.Number({ title: 'PackagedLength', description: 'Length used for shipping calculation.' }),
    ),
    PackagedWeightKg: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'PackagedWeightKg',
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    PackagedWidth: t.Optional(
      t.Number({ title: 'PackagedWidth', description: 'Width used for shipping calculation.' }),
    ),
    ProductId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'ProductId',
        description: 'ID of the Product associated with this SKU.',
      }),
    ),
    RefId: t.Optional(
      t.String({
        title: 'RefId',
        description:
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
      }),
    ),
    RewardValue: t.Optional(
      t.Number({
        title: 'RewardValue',
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        title: 'UnitMultiplier',
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(
      t.Array(t.String({ title: '', description: 'Video URL.' }), {
        title: 'Videos',
        description: 'Videos URLs.',
      }),
    ),
    WeightKg: t.Optional(
      t.Number({
        title: 'WeightKg',
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ title: 'Width', description: 'SKU real width.' })),
  }),
  putApiCatalogPvtStockkeepingunitCopyBySkuIdfromBySkuIdtoFileParams: t.Object({
    skuIdfrom: t.Integer({ maximum: 9007199254740991, example: 1 }),
    skuIdto: t.Integer({ maximum: 9007199254740991, example: 2 }),
  }),
  putApiCatalogPvtStockkeepingunitCopyBySkuIdfromBySkuIdtoFileHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitCopyBySkuIdfromBySkuIdtoFileResponse200: t.Array(
    t.Object(
      {
        ArchiveId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 155404,
            description: 'Unique identifier of the image file.',
          }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'Id',
            description: 'Unique identifier of the association of the Image to the SKU.',
          }),
        ),
        IsMain: t.Optional(
          t.Boolean({
            example: true,
            title: 'IsMain',
            description: 'Defines if the Image is the Main Image of the SKU.',
          }),
        ),
        Label: t.Optional(
          t.Union([
            t.String({ example: 'cat', title: 'Label', description: 'Image label.' }),
            t.Null(),
          ]),
        ),
        SkuId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'SkuId',
            description: 'Unique identifier of the SKU.',
          }),
        ),
      },
      { description: "Object containing each SKU File's information." },
    ),
    {
      example: [
        { ArchiveId: 155404, Id: 1964, IsMain: true, Label: '', SkuId: 1 },
        { ArchiveId: 155429, Id: 1965, IsMain: false, Label: '', SkuId: 1 },
      ],
      description:
        "Array with objects containing information about each of the target SKU's Files.",
    },
  ),
  deleteApiCatalogPvtStockkeepingunitDisassociateBySkuIdFileBySkuFileIdParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    skuFileId: t.Integer({ maximum: 9007199254740991, example: 32 }),
  }),
  deleteApiCatalogPvtStockkeepingunitDisassociateBySkuIdFileBySkuFileIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuParams: t.Object({ skuId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  SkuHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuResponse200: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        title: 'ActivateIfPossible',
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'CommercialConditionId',
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      }),
    ),
    CreationDate: t.Optional(
      t.String({ title: 'CreationDate', description: "Date and time of the SKU's creation." }),
    ),
    CubicWeight: t.Optional(
      t.Number({
        title: 'CubicWeight',
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          title: 'EstimatedDateArrival',
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ title: 'Height', description: 'SKU real height.' })),
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU unique identifier.' })),
    IsActive: t.Optional(
      t.Boolean({
        title: 'IsActive',
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
      }),
    ),
    IsKit: t.Optional(
      t.Boolean({
        title: 'IsKit',
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({
        title: 'KitItensSellApart',
        description: 'Defines if Kit components can be sold apart.',
      }),
    ),
    Length: t.Optional(t.Number({ title: 'Length', description: 'SKU real length.' })),
    ManufacturerCode: t.Optional(
      t.String({
        title: 'ManufacturerCode',
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      }),
    ),
    MeasurementUnit: t.Optional(
      t.String({
        example: 'un',
        title: 'MeasurementUnit',
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          title: 'ModalType',
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.String({
        title: 'Name',
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      }),
    ),
    PackagedHeight: t.Optional(
      t.Number({ title: 'PackagedHeight', description: 'Height used for shipping calculation.' }),
    ),
    PackagedLength: t.Optional(
      t.Number({ title: 'PackagedLength', description: 'Length used for shipping calculation.' }),
    ),
    PackagedWeightKg: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'PackagedWeightKg',
        description: 'Weight used for shipping calculation.',
      }),
    ),
    PackagedWidth: t.Optional(
      t.Number({ title: 'PackagedWidth', description: 'Width used for shipping calculation.' }),
    ),
    ProductId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'ProductId',
        description: 'ID of the Product associated with this SKU.',
      }),
    ),
    RefId: t.Optional(
      t.String({
        title: 'RefId',
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
      }),
    ),
    RewardValue: t.Optional(
      t.Number({
        title: 'RewardValue',
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        title: 'UnitMultiplier',
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(
      t.Array(t.String({ title: '', description: 'Video URL.' }), {
        title: 'Videos',
        description: 'Videos URLs.',
      }),
    ),
    WeightKg: t.Optional(
      t.Number({
        title: 'WeightKg',
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ title: 'Width', description: 'SKU real width.' })),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdBody: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        example: false,
        title: 'ActivateIfPossible',
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CommercialConditionId',
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      }),
    ),
    CreationDate: t.Optional(
      t.String({
        example: '2020-01-25T15:51:00',
        title: 'CreationDate',
        description: "Date and time of the SKU's creation.",
      }),
    ),
    CubicWeight: t.Optional(
      t.Number({
        example: 0.1667,
        title: 'CubicWeight',
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          example: null,
          title: 'EstimatedDateArrival',
          description:
            'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ example: 1, title: 'Height', description: 'SKU real height.' })),
    IsActive: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsActive',
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
      }),
    ),
    IsKit: t.Optional(
      t.Boolean({
        example: false,
        title: 'IsKit',
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({
        example: false,
        title: 'KitItensSellApart',
        description: 'Defines if Kit components can be sold apart.',
      }),
    ),
    Length: t.Optional(t.Number({ example: 1, title: 'Length', description: 'SKU real length.' })),
    ManufacturerCode: t.Optional(
      t.String({
        example: '123',
        title: 'ManufacturerCode',
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      }),
    ),
    MeasurementUnit: t.Optional(
      t.String({
        example: 'un',
        title: 'MeasurementUnit',
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          example: null,
          title: 'ModalType',
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.String({
      example: 'Size 10',
      title: 'Name',
      description:
        'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
    }),
    PackagedHeight: t.Number({
      example: 10,
      title: 'PackagedHeight',
      description: 'Height used for shipping calculation.',
    }),
    PackagedLength: t.Number({
      example: 10,
      title: 'PackagedLength',
      description: 'Length used for shipping calculation.',
    }),
    PackagedWeightKg: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      title: 'PackagedWeightKg',
      description:
        'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
    }),
    PackagedWidth: t.Number({
      example: 10,
      title: 'PackagedWidth',
      description: 'Width used for shipping calculation.',
    }),
    ProductId: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      title: 'ProductId',
      description: 'ID of the Product associated with this SKU.',
    }),
    RefId: t.Optional(
      t.String({
        example: 'B096QW8Y8Z',
        title: 'RefId',
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
      }),
    ),
    RewardValue: t.Optional(
      t.Number({
        example: 1,
        title: 'RewardValue',
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        example: 2,
        title: 'UnitMultiplier',
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(
      t.Array(t.String({ example: 'https://www.youtube.com/', title: '', description: 'URL' }), {
        example: ['https://www.youtube.com/'],
        title: 'Videos',
        description: 'Videos URLs',
      }),
    ),
    WeightKg: t.Optional(
      t.Number({
        example: 1,
        title: 'WeightKg',
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ example: 1, title: 'Width', description: 'SKU real width.' })),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdResponse200: t.Object({
    ActivateIfPossible: t.Optional(
      t.Boolean({
        title: 'ActivateIfPossible',
        description:
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
      }),
    ),
    CommercialConditionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'CommercialConditionId',
        description:
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
      }),
    ),
    CreationDate: t.Optional(t.String({ description: "Date and time of the SKU's creation." })),
    CubicWeight: t.Optional(
      t.Number({
        title: 'CubicWeight',
        description:
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
      }),
    ),
    EstimatedDateArrival: t.Optional(
      t.Union([
        t.String({
          title: 'EstimatedDateArrival',
          description:
            'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(t.Number({ title: 'Height', description: 'SKU real height.' })),
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU unique identifier.' })),
    IsActive: t.Optional(
      t.Boolean({
        title: 'IsActive',
        description: 'Shows if the SKU is active (`true`) or not (`false`).',
      }),
    ),
    IsKit: t.Optional(
      t.Boolean({
        title: 'IsKit',
        description:
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
      }),
    ),
    KitItensSellApart: t.Optional(
      t.Boolean({
        title: 'KitItensSellApart',
        description: 'Defines if Kit components can be sold apart.',
      }),
    ),
    Length: t.Optional(t.Number({ title: 'Length', description: 'SKU real length.' })),
    ManufacturerCode: t.Optional(
      t.String({
        title: 'ManufacturerCode',
        description:
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
      }),
    ),
    MeasurementUnit: t.Optional(
      t.String({
        example: 'un',
        title: 'MeasurementUnit',
        description:
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
      }),
    ),
    ModalType: t.Optional(
      t.Union([
        t.String({
          title: 'ModalType',
          description:
            'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.String({
        title: 'Name',
        description:
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
      }),
    ),
    PackagedHeight: t.Optional(
      t.Number({ title: 'PackagedHeight', description: 'Height used for shipping calculation.' }),
    ),
    PackagedLength: t.Optional(
      t.Number({ title: 'PackagedLength', description: 'Length used for shipping calculation.' }),
    ),
    PackagedWeightKg: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'PackagedWeightKg',
        description:
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    PackagedWidth: t.Optional(
      t.Number({ title: 'PackagedWidth', description: 'Width used for shipping calculation.' }),
    ),
    ProductId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'ProductId',
        description: 'ID of the Product associated with this SKU.',
      }),
    ),
    RefId: t.Optional(
      t.String({
        title: 'RefId',
        description:
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
      }),
    ),
    RewardValue: t.Optional(
      t.Number({
        title: 'RewardValue',
        description:
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
      }),
    ),
    UnitMultiplier: t.Optional(
      t.Number({
        title: 'UnitMultiplier',
        description:
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
      }),
    ),
    Videos: t.Optional(
      t.Array(t.String({ title: '', description: 'Video URL.' }), {
        title: 'Videos',
        description: 'Videos URLs.',
      }),
    ),
    WeightKg: t.Optional(
      t.Number({
        title: 'WeightKg',
        description:
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
      }),
    ),
    Width: t.Optional(t.Number({ title: 'Width', description: 'SKU real width.' })),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdAttachmentParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdAttachmentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdAttachmentResponse200: t.Array(
    t.Object(
      {
        AttachmentId: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: 'Attachment ID.' }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 31,
            description: "Identifier of the SKU's association to the attachment.",
          }),
        ),
        SkuId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 7,
            description: 'Unique identifier of the SKU.',
          }),
        ),
      },
      {
        description:
          'Object containing information about the association between the SKU and the attachment.',
      },
    ),
    {
      description:
        'Array of objects with information about the association between the attachments and the SKU.',
    },
  ),
  GetSKUComplementbySKUIDParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetSKUComplementbySKUIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUComplementsbyComplementTypeIDParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    complementTypeId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetSKUComplementsbyComplementTypeIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdEanParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdEanHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdEanResponse200: t.Array(
    t.String({ example: '1234567890123', description: 'EAN.' }),
    { description: 'Array with EANs associated with the SKU.' },
  ),
  deleteApiCatalogPvtStockkeepingunitBySkuIdEanParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdEanHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdEanByEanParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    ean: t.String({ example: '1234567' }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdEanByEanHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdEanByEanParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    ean: t.String({ example: 'ABC123' }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdEanByEanHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdFileParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdFileHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdFileResponse200: t.Array(
    t.Object(
      {
        ArchiveId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'ArchiveId',
            description: 'Unique identifier of the Image.',
          }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'Id',
            description: 'Unique identifier of the association of the Image to the SKU.',
          }),
        ),
        IsMain: t.Optional(
          t.Boolean({
            example: true,
            title: 'IsMain',
            description: 'Defines if the Image is the Main Image of the SKU.',
          }),
        ),
        Label: t.Optional(
          t.Union([
            t.String({ example: 'cat', title: 'Label', description: 'Image label.' }),
            t.Null(),
          ]),
        ),
        Name: t.Optional(
          t.String({ example: 'cat-picture', title: 'Name', description: 'Image name.' }),
        ),
        SkuId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'SkuId',
            description: 'Unique identifier of the SKU.',
          }),
        ),
      },
      { description: "Object containing each SKU File's information." },
    ),
    {
      example: [
        {
          ArchiveId: 155485,
          Id: 549,
          IsMain: true,
          Label: 'miau',
          Name: 'chimera-cat-quimera-5',
          SkuId: 310118490,
        },
        {
          ArchiveId: 155486,
          Id: 550,
          IsMain: false,
          Label: 'Gato siames',
          Name: 'Gato-siames',
          SkuId: 310118490,
        },
        {
          ArchiveId: 155491,
          Id: 555,
          IsMain: false,
          Label: null,
          Name: 'Cat-Sleeping-Pics',
          SkuId: 310118490,
        },
      ],
      description: 'Array with objects containing SKU Files information.',
    },
  ),
  postApiCatalogPvtStockkeepingunitBySkuIdFileParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 123456 }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdFileHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdFileResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Unique identifier of the image file.',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        }),
      ),
      IsMain: t.Optional(
        t.Boolean({ description: 'Set the image as the main image for the product.' }),
      ),
      Label: t.Optional(t.String({ description: 'Image label.' })),
      SkuId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
    },
    { title: '' },
  ),
  deleteApiCatalogPvtStockkeepingunitBySkuIdFileParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdFileHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdFileBySkuFileIdParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 123456 }),
    skuFileId: t.Integer({ maximum: 9007199254740991, example: 517 }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdFileBySkuFileIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdFileBySkuFileIdResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Unique identifier of the image file.',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
        }),
      ),
      IsMain: t.Optional(
        t.Boolean({ description: 'Set the image as the main image for the product.' }),
      ),
      Label: t.Optional(t.String({ description: 'Image label.' })),
      SkuId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
    },
    { title: '' },
  ),
  deleteApiCatalogPvtStockkeepingunitBySkuIdFileBySkuFileIdParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    skuFileId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdFileBySkuFileIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdSpecificationParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitBySkuIdSpecificationResponse200: t.Array(
    SKUSpecificationResponseSchema,
  ),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 21 }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationBody: t.Object(
    {
      FieldId: t.Integer({
        maximum: 9007199254740991,
        example: 32,
        title: 'FieldId',
        description: 'Specification unique identifier. This field cannot be updated.',
      }),
      FieldValueId: t.Integer({
        maximum: 9007199254740991,
        example: 131,
        title: 'FieldValueId',
        description:
          'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
      }),
      Id: t.Integer({
        maximum: 9007199254740991,
        example: 65,
        title: 'Id',
        description:
          'Specification and SKU association unique identifier. This field cannot be updated.',
      }),
      SkuId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 21,
          title: 'SkuId',
          description: 'SKU unique identifier. This field cannot be updated.',
        }),
      ),
      Text: t.Optional(
        t.String({
          example: 'Red',
          title: 'Text',
          description:
            'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
        }),
      ),
    },
    { title: 'Request Body' },
  ),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationResponse200: t.Array(
    SKUSpecificationResponseSchema,
  ),
  postApiCatalogPvtStockkeepingunitBySkuIdSpecificationParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1234568387 }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitBySkuIdSpecificationBody: t.Object(
    {
      FieldId: t.Integer({
        maximum: 9007199254740991,
        example: 13,
        title: 'FieldId',
        description: 'Specification ID.',
      }),
      FieldValueId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 101,
          title: 'FieldValueId',
          description:
            'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        }),
      ),
    },
    { title: '' },
  ),
  deleteApiCatalogPvtStockkeepingunitBySkuIdSpecificationParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdSpecificationBySpecificationIdParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    specificationId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitBySkuIdSpecificationBySpecificationIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationvalueParams: t.Object({
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationvalueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationvalueBody: t.Object(
    {
      FieldName: t.String({ example: 'Material', description: 'Specification name.' }),
      FieldValues: t.Array(t.String({ example: 'M', description: 'Specification value.' }), {
        example: ['M'],
        description:
          'Array of specification values. SKU Specifications must contain only one value.',
      }),
      GroupName: t.String({ example: 'Composition', description: 'Group name.' }),
      RootLevelSpecification: t.Boolean({
        example: true,
        description: 'Root level specification.',
      }),
    },
    {
      example: {
        FieldName: 'Size',
        FieldValues: ['M'],
        GroupName: 'Sizes',
        RootLevelSpecification: true,
      },
      description: '',
    },
  ),
  putApiCatalogPvtStockkeepingunitBySkuIdSpecificationvalueResponse200: t.Array(
    t.Object(
      {
        FieldId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Specification ID.' }),
        ),
        FieldValueId: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Current specification value ID.' }),
        ),
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the association of the SKU and the specification.',
          }),
        ),
        SkuId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
        Text: t.Optional(t.String({ description: 'Current specification value text.' })),
      },
      { description: 'Object with information of the specification.' },
    ),
    {
      example: [{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }],
      title: '',
      description: 'Array with information of all SKU specifications.',
    },
  ),
  getApiCatalogPvtStockkeepingunitkitQuery: t.Object({
    skuId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    parentSkuId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
  }),
  getApiCatalogPvtStockkeepingunitkitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitkitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtStockkeepingunitkitBody: t.Object(
    {
      Quantity: t.Integer({
        maximum: 9007199254740991,
        example: 3,
        title: 'Quantity',
        description: 'Component quantity.',
      }),
      StockKeepingUnitId: t.Integer({
        maximum: 9007199254740991,
        example: 31018374,
        title: 'StockKeepingUnitId',
        description: 'Component SKU ID.',
      }),
      StockKeepingUnitParent: t.Integer({
        maximum: 9007199254740991,
        example: 31018373,
        title: 'StockKeepingUnitParent',
        description: 'SKU ID of the SKU Kit.',
      }),
      UnitPrice: t.Number({
        example: 15.5,
        title: 'UnitPrice',
        description: 'Component price per unit.',
      }),
    },
    { title: 'Request body' },
  ),
  deleteApiCatalogPvtStockkeepingunitkitQuery: t.Object({
    skuId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    parentSkuId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
  }),
  deleteApiCatalogPvtStockkeepingunitkitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtStockkeepingunitkitByKitIdParams: t.Object({
    kitId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  getApiCatalogPvtStockkeepingunitkitByKitIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtStockkeepingunitkitByKitIdParams: t.Object({
    kitId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtStockkeepingunitkitByKitIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBody: t.Object(
    {
      CollectionId: t.Integer({
        maximum: 9007199254740991,
        example: 17,
        title: 'CollectionId',
        description: 'SubCollection ID.',
      }),
      Name: t.String({ example: 'group 1', title: 'Name', description: 'SubCollection Name.' }),
      PreSale: t.Boolean({
        example: false,
        title: 'PreSale',
        description: 'Defines PreSale date.',
      }),
      Release: t.Boolean({
        example: false,
        title: 'Release',
        description: 'Defines Release date.',
      }),
      Type: t.String({
        example: 'Inclusive',
        title: 'Type',
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      }),
    },
    { title: '' },
  ),
  postApiCatalogPvtSubcollectionResponse200: t.Object(
    {
      CollectionId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Collection ID.' }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Subcollection ID.' })),
      Name: t.Optional(t.String({ description: 'Subcollection Name.' })),
      PreSale: t.Optional(t.Boolean({ description: 'Defines if the collection is on PreSale.' })),
      Release: t.Optional(
        t.Boolean({ description: 'Defines if the collection is a new released one.' }),
      ),
      Type: t.Optional(
        t.String({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    },
    { title: '' },
  ),
  getApiCatalogPvtSubcollectionBySubCollectionIdParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 17 }),
  }),
  getApiCatalogPvtSubcollectionBySubCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalogPvtSubcollectionBySubCollectionIdResponse200: t.Object(
    {
      CollectionId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Collection ID.' }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Subcollection ID.' })),
      Name: t.Optional(t.String({ description: 'Subcollection Name.' })),
      PreSale: t.Optional(t.Boolean({ description: 'Defines if the collection is on PreSale.' })),
      Release: t.Optional(
        t.Boolean({ description: 'Defines if the collection is a new released one.' }),
      ),
      Type: t.Optional(
        t.String({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    },
    { title: '' },
  ),
  putApiCatalogPvtSubcollectionBySubCollectionIdParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 17 }),
  }),
  putApiCatalogPvtSubcollectionBySubCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSubcollectionBySubCollectionIdBody: t.Object(
    {
      CollectionId: t.Integer({
        maximum: 9007199254740991,
        example: 17,
        title: 'CollectionId',
        description: 'Collection ID.',
      }),
      Name: t.String({ example: 'group 1', title: 'Name', description: 'Subcollection Name.' }),
      PreSale: t.Boolean({
        example: false,
        title: 'PreSale',
        description: 'Defines PreSale date.',
      }),
      Release: t.Boolean({
        example: false,
        title: 'Release',
        description: 'Defines Release date.',
      }),
      Type: t.String({
        example: 'Inclusive',
        title: 'Type',
        description:
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
      }),
    },
    { title: '' },
  ),
  putApiCatalogPvtSubcollectionBySubCollectionIdResponse200: t.Object(
    {
      CollectionId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Collection ID.' }),
      ),
      Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Subcollection ID.' })),
      Name: t.Optional(t.String({ description: 'Subcollection Name.' })),
      PreSale: t.Optional(t.Boolean({ description: 'Defines if the collection is on PreSale.' })),
      Release: t.Optional(
        t.Boolean({ description: 'Defines if the collection is a new released one.' }),
      ),
      Type: t.Optional(
        t.String({
          description:
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        }),
      ),
    },
    { title: '' },
  ),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdBrandParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdBrandBody: t.Object(
    {
      BrandId: t.Integer({
        maximum: 9007199254740991,
        example: 2000000,
        title: 'BrandId',
        description: 'Unique identifier of a Brand.',
      }),
    },
    { title: 'Request body' },
  ),
  postApiCatalogPvtSubcollectionBySubCollectionIdBrandResponse200: t.Object(
    {
      BrandId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2000000,
          description: 'Unique identifier of the Brand.',
        }),
      ),
      SubCollectionId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 17,
          description: 'Subcollection’s unique numerical identifier.',
        }),
      ),
    },
    { example: { BrandId: 2000000, SubCollectionId: 17 } },
  ),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdBrandByCategoryIdParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    categoryId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdBrandByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdCategoryParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdCategoryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdCategoryBody: t.Object(
    {
      CategoryId: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        title: 'CategoryId',
        description: 'Unique identifier of a Category.',
      }),
    },
    { title: 'Request body' },
  ),
  postApiCatalogPvtSubcollectionBySubCollectionIdCategoryResponse200: t.Object(
    {
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'CategoryId',
          description: 'Unique identifier of the Category.',
        }),
      ),
      SubCollectionId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 17,
          description: 'Subcollection’s unique numerical identifier.',
        }),
      ),
    },
    { example: { CategoryId: 1, SubCollectionId: 17 } },
  ),
  postApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitBody: t.Object(
    {
      SkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'SkuId',
        description: 'Unique identifier of an SKU.',
      }),
    },
    { title: 'Request body' },
  ),
  postApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitResponse200: t.Object(
    {
      SkuId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Unique identifier of the SKU.',
        }),
      ),
      SubCollectionId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 17,
          description: 'Subcollection’s unique numerical identifier.',
        }),
      ),
    },
    { example: { SkuId: 1, SubCollectionId: 17 } },
  ),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitBySkuIdParams: t.Object({
    subCollectionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    skuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSubcollectionBySubCollectionIdStockkeepingunitBySkuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiCatalogPvtSupplierHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  putApiCatalogPvtSupplierBySupplierIdParams: t.Object({
    supplierId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putApiCatalogPvtSupplierBySupplierIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  deleteApiCatalogPvtSupplierBySupplierIdParams: t.Object({
    supplierId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteApiCatalogPvtSupplierBySupplierIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CategoryTreeParams: t.Object({ categoryLevels: t.String({ example: '1' }) }),
  CategoryTreeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CategoryTreeResponse200: t.Array(GetCategoryTreeSchema),
  ProductVariationsParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  ProductVariationsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ProductVariationsResponse200: t.Object(
    {
      available: t.Optional(
        t.Boolean({
          description: 'Defines if the product is available (`true`) or not (`false`).',
        }),
      ),
      dimensions: t.Optional(
        t.Array(t.String({ description: 'Name of the SKU specification.' }), {
          description: 'Lists SKU specifications.',
        }),
      ),
      dimensionsInputType: t.Optional(
        t.Record(t.String(), t.String(), {
          description:
            'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
        }),
      ),
      dimensionsMap: t.Optional(
        t.Record(t.String(), t.Array(t.Unknown()), {
          description: 'Lists SKU specifications and their possible values inside arrays.',
        }),
      ),
      displayMode: t.Optional(t.String({ description: 'Defines the mannner SKUs are displayed.' })),
      name: t.Optional(t.String({ description: 'Product name.' })),
      productId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Product’s unique numerical identifier.',
        }),
      ),
      salesChannel: t.Optional(t.String({ description: 'Trade policy ID.' })),
      skus: t.Optional(
        t.Array(
          t.Object(
            {
              available: t.Optional(
                t.Boolean({
                  description: 'Defines if the SKU is available (`true`) or not (`false`).',
                }),
              ),
              availablequantity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Available quantity of the SKU in stock.',
                }),
              ),
              bestPrice: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Best price.' }),
              ),
              bestPriceFormated: t.Optional(
                t.String({ description: 'Best price formatted according to the valid currency.' }),
              ),
              cacheVersionUsedToCallCheckout: t.Optional(
                t.Union([
                  t.String({ description: 'Cache version used to call Checkout.' }),
                  t.Null(),
                ]),
              ),
              dimensions: t.Optional(
                t.Record(t.String(), t.String(), {
                  description: 'Lists SKU specifications and their respective values.',
                }),
              ),
              image: t.Optional(t.String({ description: 'SKU image URL.' })),
              installments: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Number of installments.' }),
              ),
              installmentsInsterestRate: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Interest rate of installments.',
                  }),
                  t.Null(),
                ]),
              ),
              installmentsValue: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Value of installments.' }),
              ),
              listPrice: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'List price.' }),
              ),
              listPriceFormated: t.Optional(
                t.String({ description: 'List price formatted according to the valid currency.' }),
              ),
              measures: t.Optional(
                t.Object(
                  {
                    cubicweight: t.Optional(t.Number({ description: 'Cubic weight.' })),
                    height: t.Optional(t.Number({ description: 'Height.' })),
                    length: t.Optional(t.Number({ description: 'Length.' })),
                    weight: t.Optional(t.Number({ description: 'Weight.' })),
                    width: t.Optional(t.Number({ description: 'Width.' })),
                  },
                  { description: 'SKU measures.' },
                ),
              ),
              rewardValue: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'SKU reward value for rewards program.',
                }),
              ),
              sellerId: t.Optional(t.String({ description: 'Seller ID.' })),
              sku: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' })),
              skuname: t.Optional(t.String({ description: 'SKU Name.' })),
              spotPrice: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Spot price.' }),
              ),
              taxAsInt: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Tax value.' }),
              ),
              taxFormated: t.Optional(
                t.String({ description: 'Tax value formatted according to the valid currency.' }),
              ),
              unitMultiplier: t.Optional(t.Number({ description: 'SKU Unit Multiplier.' })),
            },
            { description: 'Object containing information about a specific SKU.' },
          ),
          { description: "Array containing information about the product's SKUs." },
        ),
      ),
    },
    {
      example: {
        available: true,
        dimensions: ['Cores', 'Tamanho', 'País de origem', 'Gênero'],
        dimensionsInputType: {
          Cores: 'Combo',
          Gênero: 'Combo',
          'País de origem': 'Combo',
          Tamanho: 'Combo',
        },
        dimensionsMap: {
          Cores: ['Amarelo', 'Azul', 'Vermelho'],
          Gênero: ['Masculino'],
          'País de origem': ['Brasil'],
          Tamanho: ['P', 'M', 'G'],
        },
        displayMode: 'lista',
        name: 'Camisa Masculina',
        productId: 9,
        salesChannel: '2',
        skus: [
          {
            available: false,
            availablequantity: 0,
            bestPrice: 999987600,
            bestPriceFormated: 'R$ 9.999.876,00',
            cacheVersionUsedToCallCheckout: null,
            dimensions: {
              Cores: 'Amarelo',
              Gênero: 'Masculino',
              'País de origem': 'Brasil',
              Tamanho: 'G',
            },
            image:
              'https://lojadobreno.vteximg.com.br/arquivos/ids/155467-292-292/image-5d7ad76ad1954c53adecab4138319034.jpg?v=637321899584500000',
            installments: 0,
            installmentsInsterestRate: null,
            installmentsValue: 0,
            listPrice: 0,
            listPriceFormated: 'R$ 0,00',
            measures: { cubicweight: 1, height: 5, length: 20, weight: 200, width: 20 },
            rewardValue: 0,
            seller: 'lojadobreno',
            sellerId: '1',
            sku: 310118454,
            skuname: 'Amarela - G',
            spotPrice: 999987600,
            taxAsInt: 0,
            taxFormated: 'R$ 0,00',
            unitMultiplier: 1,
          },
          {
            available: true,
            availablequantity: 99999,
            bestPrice: 2000,
            bestPriceFormated: 'R$ 20,00',
            cacheVersionUsedToCallCheckout: '38395F1AEF59DF5CEAEDE472328145CD_',
            dimensions: {
              Cores: 'Vermelho',
              Gênero: 'Masculino',
              'País de origem': 'Brasil',
              Tamanho: 'M',
            },
            image:
              'https://lojadobreno.vteximg.com.br/arquivos/ids/155468-292-292/image-601a6099aace48b89d26fc9f22e8e611.jpg?v=637321906602470000',
            installments: 1,
            installmentsInsterestRate: 0,
            installmentsValue: 2000,
            listPrice: 0,
            listPriceFormated: 'R$ 0,00',
            measures: { cubicweight: 0.4167, height: 5, length: 20, weight: 200, width: 20 },
            rewardValue: 0,
            seller: 'pedrostore',
            sellerId: 'pedrostore',
            sku: 310118455,
            skuname: 'Vermelha - M',
            spotPrice: 2000,
            taxAsInt: 0,
            taxFormated: 'R$ 0,00',
            unitMultiplier: 1,
          },
        ],
      },
      description: 'Response body.',
    },
  ),
  SalesChannelbyIdParams: t.Object({ salesChannelId: t.String({ example: '1' }) }),
  SalesChannelbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SalesChannelbyIdResponse200: t.Object({
    ConditionRule: t.Optional(
      t.Union([
        t.String({
          example: 'approved=true',
          title: 'ConditionRule',
          description: 'Defines what is the conditional rule to activate de Sales Channel.',
        }),
        t.Null(),
      ]),
    ),
    CountryCode: t.Optional(
      t.String({
        example: 'BRA',
        title: 'Id',
        description: 'Country Code in ISO 3166-1 alfa-3 Standard.',
      }),
    ),
    CultureInfo: t.Optional(
      t.String({
        example: 'pt-BR',
        title: 'CultureInfo',
        description: 'Language Country code in LCIDstring Standard.',
      }),
    ),
    CurrencyCode: t.Optional(
      t.String({
        example: 'BRL',
        title: 'CurrencyCode',
        description: 'Currency Code in ISO 4217 standard.',
      }),
    ),
    CurrencyDecimalDigits: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'CurrencyDecimalDigits',
        description: 'Quantity of Currency Decimal Digits.',
      }),
    ),
    CurrencyFormatInfo: t.Optional(
      t.Object(
        {
          CurrencyDecimalDigits: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              title: 'CurrencyDecimalDigits',
              description: 'Quantity of Currency Decimal Digits.',
            }),
          ),
          CurrencyDecimalSeparator: t.Optional(
            t.String({
              example: ',',
              title: 'CurrencyDecimalSeparator',
              description: 'Defines which Currency Decimal Separator will be applied.',
            }),
          ),
          CurrencyGroupSeparator: t.Optional(
            t.String({
              example: '.',
              title: 'CurrencyGroupSeparator',
              description: 'Defines which Currency Group Separator will be applied.',
            }),
          ),
          CurrencyGroupSize: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3,
              title: 'CurrencyGroupSize',
              description: 'Define how many characters will be grouped.',
            }),
          ),
          StartsWithCurrencySymbol: t.Optional(
            t.Boolean({
              example: true,
              title: 'StartsWithCurrencySymbol',
              description:
                'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
            }),
          ),
        },
        { title: 'CurrencyFormatInfo', description: 'Object with currency format.' },
      ),
    ),
    CurrencyLocale: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1046,
        title: 'CurrencyLocale',
        description: 'Currency Locale Code in LCID standard.',
      }),
    ),
    CurrencySymbol: t.Optional(
      t.String({ example: 'R$', title: 'CurrencySymbol', description: 'Currency symbol.' }),
    ),
    Id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'Id',
        description: 'Sales Channel unique identifier.',
      }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        title: 'IsActive',
        description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
      }),
    ),
    Name: t.Optional(
      t.String({ example: 'Loja Principal', title: 'Id', description: 'Sales Channel name.' }),
    ),
    Origin: t.Optional(
      t.Union([
        t.String({
          example: null,
          title: 'Origin',
          description: 'Origin of products in the Sales Channel.',
        }),
        t.Null(),
      ]),
    ),
    Position: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Position',
          description: 'Defines the position on index.',
        }),
        t.Null(),
      ]),
    ),
    ProductClusterId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: null,
          title: 'ProductClusterId',
          description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
        }),
        t.Null(),
      ]),
    ),
    TimeZone: t.Optional(
      t.String({
        example: 'E. South America Standard Time',
        title: 'TimeZone',
        description: 'Name of Time Zone.',
      }),
    ),
  }),
  SkuIdlistbyRefIdlistHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuIdlistbyRefIdlistBody: t.Array(
    t.String({ example: '799', title: 'RefId', description: 'SKU Reference ID.' }),
    {
      title: 'body',
      description:
        "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
    },
  ),
  SkuIdlistbyRefIdlistResponse200: t.Record(
    t.String(),
    t.String({ description: 'Reference ID.' }),
    {
      description:
        'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
    },
  ),
  SpecificationsByCategoryIdParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  SpecificationsByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsTreeByCategoryIdParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  SpecificationsTreeByCategoryIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsFieldParams: t.Object({
    fieldId: t.Integer({ maximum: 9007199254740991, example: 88 }),
  }),
  SpecificationsFieldHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsFieldResponse200: t.Object(
    {
      DefaultValue: t.Optional(
        t.Union([t.String({ description: 'Specification default value.' }), t.Null()]),
      ),
      Description: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
      FieldGroupId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'ID of the group of specifications that contains the new specification.',
        }),
      ),
      FieldGroupName: t.Optional(t.String({ description: 'Specification Field Group Name.' })),
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification field ID.' }),
      ),
      FieldTypeId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          title: 'FieldTypeId',
          description:
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        }),
      ),
      FieldTypeName: t.Optional(
        t.String({
          title: 'FieldTypeName',
          description:
            'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
        }),
      ),
      FieldValueId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Specification value ID.' }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'Enable (`true`) or disable (`false`) specification.' }),
      ),
      IsFilter: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        }),
      ),
      IsOnProductDetails: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        }),
      ),
      IsRequired: t.Optional(
        t.Boolean({
          description: 'Makes the specification mandatory (`true`) or optional (`false`).',
        }),
      ),
      IsSideMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        }),
      ),
      IsStockKeepingUnit: t.Optional(
        t.Boolean({
          description:
            'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        }),
      ),
      IsTopMenuLinkActive: t.Optional(
        t.Boolean({
          description:
            "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        }),
      ),
      IsWizard: t.Optional(t.Union([t.Boolean({ deprecated: true }), t.Null()])),
      Name: t.Optional(t.String({ description: 'Specification field name.' })),
      Position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        }),
      ),
    },
    { title: '' },
  ),
  SpecificationsValuesByFieldIdParams: t.Object({
    fieldId: t.Integer({ maximum: 9007199254740991, example: 34 }),
  }),
  SpecificationsValuesByFieldIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsValuesByFieldIdResponse200: t.Array(GetSpecFieldValueSchema),
  SpecificationsGroupGetParams: t.Object({ groupId: t.String({ example: '6' }) }),
  SpecificationsGroupGetHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  BrandListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  BrandListResponse200: t.Array(BrandGetSchema, {
    description: 'An array with all brands registered in the store.',
  }),
  BrandListPerPageQuery: t.Object({
    pageSize: t.Integer({ maximum: 9007199254740991, example: 5 }),
    page: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  BrandListPerPageHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  BrandListPerPageResponse200: t.Object(
    {
      items: t.Array(BrandGetSchema, {
        title: 'items',
        description: "Array of objects with information of the store's brands.",
      }),
      paging: t.Object(
        {
          page: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'page',
            description: 'Page number of the brand list.',
          }),
          pages: t.Integer({
            maximum: 9007199254740991,
            example: 2,
            title: 'pages',
            description: 'Total number of pages.',
          }),
          perPage: t.Integer({
            maximum: 9007199254740991,
            example: 3,
            title: 'perPage',
            description: 'Quantity of brands per page.',
          }),
          total: t.Integer({
            maximum: 9007199254740991,
            example: 6,
            title: 'total',
            description: 'Total of brands in the store.',
          }),
        },
        {
          example: { page: 1, pages: 2, perPage: 3, total: 6 },
          title: 'paging',
          description: 'Object with pagination information.',
        },
      ),
    },
    { title: '' },
  ),
  BrandParams: t.Object({ brandId: t.String({ example: '123' }) }),
  BrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GETAllCollectionsQuery: t.Object({
    page: t.Integer({ maximum: 9007199254740991, example: 2 }),
    pageSize: t.Integer({ maximum: 9007199254740991, example: 15 }),
    orderByAsc: t.Boolean({ example: true }),
  }),
  GETAllCollectionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GETCollectionsbyseachtermsParams: t.Object({ searchTerms: t.String({ example: 'costume' }) }),
  GETCollectionsbyseachtermsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 15 })),
    orderByAsc: t.Optional(t.Boolean({ example: true })),
  }),
  GETCollectionsbyseachtermsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetAllCommercialConditionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetAllCommercialConditionsResponse200: t.Array(
    t.Object(
      {
        Id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'Id',
            description: 'Commercial condition ID.',
          }),
        ),
        IsDefault: t.Optional(
          t.Boolean({
            example: true,
            title: 'IsDefault',
            description:
              'Defines if the commercial condition is default (`true`) or not (`false`).',
          }),
        ),
        Name: t.Optional(
          t.String({ example: 'Padrão', title: 'Name', description: 'Commercial condition name.' }),
        ),
      },
      {
        example: { Id: 1, IsDefault: true, Name: 'Padrão' },
        title: '',
        description: 'Object with information of the commercial condition.',
      },
    ),
    {
      example: [
        { Id: 1, IsDefault: true, Name: 'Padrão' },
        { Id: 2, IsDefault: false, Name: 'Secundária' },
        { Id: 3, IsDefault: false, Name: 'Parcelamento 18x' },
      ],
      title: 'Array with information of all the commercial conditions.',
    },
  ),
  GetCommercialConditionsParams: t.Object({
    commercialConditionId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetCommercialConditionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetCommercialConditionsResponse200: t.Object(
    {
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Id',
          description: 'Commercial condition ID.',
        }),
      ),
      IsDefault: t.Optional(
        t.Boolean({
          example: true,
          title: 'IsDefault',
          description: 'If the commercial condition is default (`true`) or not (`false`).',
        }),
      ),
      Name: t.Optional(
        t.String({ example: 'Padrão', title: 'Name', description: 'Commercial condition name.' }),
      ),
    },
    {
      example: { Id: 1, IsDefault: true, Name: 'Padrão' },
      title: '',
      description: 'Object with information of the commercial condition.',
    },
  ),
  IndexedInfoParams: t.Object({ productId: t.String({ example: '1' }) }),
  IndexedInfoHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ProductAndSkuIdsQuery: t.Object({
    categoryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    _from: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    _to: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
    ),
  }),
  ProductAndSkuIdsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ProductAndSkuIdsResponse200: t.Object({
    data: t.Optional(
      t.Object(
        {
          'Product ID': t.Optional(
            t.Array(t.Unknown(), { description: 'Array with SKU IDs of a certain product.' }),
          ),
        },
        {
          description:
            'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
        },
      ),
    ),
    range: t.Optional(
      t.Object(
        {
          from: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Initial product ID.' }),
          ),
          to: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Final product ID.' }),
          ),
          total: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Total quantity of SKUs.' }),
          ),
        },
        { description: 'Object with information about the product and SKUs list.' },
      ),
    ),
  }),
  ProductandTradePolicyParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  ProductandTradePolicyHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ProductandTradePolicyResponse200: t.Object(
    {
      AdWordsRemarketingCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      BrandId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2000000,
          title: 'BrandId',
          description: 'Product brand ID.',
        }),
      ),
      CategoryId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          title: 'CategoryId',
          description: 'Product category ID.',
        }),
      ),
      DepartmentId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'DepartmentId',
          description: 'Product department ID.',
        }),
      ),
      Description: t.Optional(
        t.String({
          example: 'Description',
          title: 'Description',
          description: 'Product description.',
        }),
      ),
      DescriptionShort: t.Optional(
        t.String({
          example: '',
          title: 'DescriptionShort',
          description: 'Product complement name.',
        }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Id',
          description: 'Product ID.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({
          example: true,
          title: 'IsActive',
          description: 'If the product is active (`true`) or not (`false`) at the store.',
        }),
      ),
      IsVisible: t.Optional(
        t.Boolean({
          example: true,
          title: 'IsVisible',
          description: 'If the Product is visible on the store.',
        }),
      ),
      KeyWords: t.Optional(
        t.String({
          example: 'ração, racao, animal',
          title: 'KeyWords',
          description: 'Substitutes words for the product.',
        }),
      ),
      LinkId: t.Optional(
        t.String({
          example: 'racao-royal-canin-feline-urinary',
          title: 'LinkId',
          description: 'Product text link.',
        }),
      ),
      ListStoreId: t.Optional(
        t.Array(t.Unknown(), {
          example: [1, 2],
          title: 'ListStoreId',
          description: 'List with the Trade Policies IDs that the product is included.',
        }),
      ),
      LomadeeCampaignCode: t.Optional(
        t.String({
          description: 'This is a legacy field. Do not take this information into consideration.',
          deprecated: true,
        }),
      ),
      MetaTagDescription: t.Optional(
        t.String({
          example: 'Description',
          title: 'MetaTagDescription',
          description: 'Product meta tag description.',
        }),
      ),
      Name: t.Optional(
        t.String({
          example: 'Ração Royal Canin Feline Urinary',
          title: 'Name',
          description: "Product's name. Limited to 150 characters.",
        }),
      ),
      RefId: t.Optional(
        t.String({ example: '', title: 'RefId', description: 'Product referecial code.' }),
      ),
      ReleaseDate: t.Optional(
        t.String({
          example: '2020-01-06T00:00:00',
          title: 'ReleaseDate',
          description: 'Product release date.',
        }),
      ),
      ShowWithoutStock: t.Optional(
        t.Boolean({
          example: true,
          title: 'ShowWithoutStock',
          description:
            'Defines if the Product will remain being shown in the store even if it’s out of stock.',
        }),
      ),
      SupplierId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'SupplierId',
          description: 'Product supplier ID.',
        }),
      ),
      TaxCode: t.Optional(
        t.String({ example: '', title: 'TaxCode', description: 'Product fiscal code.' }),
      ),
      Title: t.Optional(
        t.String({
          example: 'Ração Royal Canin Feline Urinary',
          title: 'Title',
          description:
            "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        }),
      ),
    },
    { title: '' },
  ),
  ProductbyRefIdParams: t.Object({ refId: t.String() }),
  ProductbyRefIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ProductbyRefIdResponse200: t.Object({
    AdWordsRemarketingCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    BrandId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the product Brand.' }),
    ),
    CategoryId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of product Category.' }),
    ),
    DepartmentId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of product department.' }),
    ),
    Description: t.Optional(t.String({ description: 'Product Description, HTML is allowed.' })),
    DescriptionShort: t.Optional(t.String({ description: 'Product Short Description.' })),
    Id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the Product.' })),
    IsActive: t.Optional(t.Boolean({ description: 'If the product is Active.' })),
    IsVisible: t.Optional(
      t.Boolean({ description: 'If the product are visible in search and list pages.' }),
    ),
    KeyWords: t.Optional(
      t.String({ description: 'Alternatives Keywords to improve the product findability.' }),
    ),
    LinkId: t.Optional(t.String({ description: 'Category URL.' })),
    ListStoreId: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991, description: 'Trade policy ID.' }), {
        description: 'Array with the ID of all the trade policies that are related to the product.',
      }),
    ),
    LomadeeCampaignCode: t.Optional(
      t.String({
        description: 'This is a legacy field. Do not take this information into consideration.',
        deprecated: true,
      }),
    ),
    MetaTagDescription: t.Optional(
      t.String({ description: 'Meta Description for the Product page.' }),
    ),
    Name: t.Optional(t.String({ description: 'Name of the Product.' })),
    RefId: t.Optional(t.String({ description: 'Product Reference ID.' })),
    ReleaseDate: t.Optional(
      t.String({
        description: 'Product Release Date, for list ordering and product cluster highlight.',
      }),
    ),
    ShowWithoutStock: t.Optional(
      t.Boolean({ description: 'If the product can be visible without stock.' }),
    ),
    SupplierId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Product Supplier ID.' }),
    ),
    TaxCode: t.Optional(t.String({ description: 'SKU Tax Code.' })),
    Title: t.Optional(
      t.String({
        description:
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
      }),
    ),
  }),
  GetProductSpecificationParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetProductSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductSpecificationResponse200: t.Array(GetorUpdateProductSpecificationSchema, {
    example: [{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }],
  }),
  UpdateProductSpecificationParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  UpdateProductSpecificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateProductSpecificationBody: t.Array(GetorUpdateProductSpecificationSchema),
  SalesChannelListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SalesChannelListResponse200: t.Array(
    t.Object({
      ConditionRule: t.Optional(
        t.Union([
          t.String({
            example: 'approved=true',
            title: 'ConditionRule',
            description: 'Defines what is the conditional rule to activate de Sales Channel.',
          }),
          t.Null(),
        ]),
      ),
      CountryCode: t.Optional(
        t.String({
          example: 'BRA',
          title: 'Id',
          description: 'Country Code in ISO 3166-1 alfa-3 Standard.',
        }),
      ),
      CultureInfo: t.Optional(
        t.String({
          example: 'pt-BR',
          title: 'CultureInfo',
          description: 'Language Country code in LCIDstring Standard.',
        }),
      ),
      CurrencyCode: t.Optional(
        t.String({
          example: 'BRL',
          title: 'CurrencyCode',
          description: 'Currency Code in ISO 4217 standard.',
        }),
      ),
      CurrencyDecimalDigits: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'CurrencyDecimalDigits',
          description: 'Quantity of Currency Decimal Digits.',
        }),
      ),
      CurrencyFormatInfo: t.Optional(
        t.Object(
          {
            CurrencyDecimalDigits: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                title: 'CurrencyDecimalDigits',
                description: 'Quantity of Currency Decimal Digits.',
              }),
            ),
            CurrencyDecimalSeparator: t.Optional(
              t.String({
                example: ',',
                title: 'CurrencyDecimalSeparator',
                description: 'Defines which Currency Decimal Separator will be applied.',
              }),
            ),
            CurrencyGroupSeparator: t.Optional(
              t.String({
                example: '.',
                title: 'CurrencyGroupSeparator',
                description: 'Defines which Currency Group Separator will be applied.',
              }),
            ),
            CurrencyGroupSize: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 3,
                title: 'CurrencyGroupSize',
                description: 'Define how many characters will be grouped.',
              }),
            ),
            StartsWithCurrencySymbol: t.Optional(
              t.Boolean({
                example: true,
                title: 'StartsWithCurrencySymbol',
                description:
                  'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
              }),
            ),
          },
          { title: 'CurrencyFormatInfo', description: 'Object with currency format.' },
        ),
      ),
      CurrencyLocale: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1046,
          title: 'CurrencyLocale',
          description: 'Currency Locale Code in LCID standard.',
        }),
      ),
      CurrencySymbol: t.Optional(
        t.String({ example: 'R$', title: 'CurrencySymbol', description: 'Currency symbol.' }),
      ),
      Id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Id',
          description: 'Sales Channel unique identifier.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({
          title: 'IsActive',
          description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
        }),
      ),
      Name: t.Optional(
        t.String({ example: 'Loja Principal', title: 'Id', description: 'Sales Channel name.' }),
      ),
      Origin: t.Optional(
        t.Union([
          t.String({
            example: null,
            title: 'Origin',
            description: 'Origin of products in the Sales Channel.',
          }),
          t.Null(),
        ]),
      ),
      Position: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'Position',
            description: 'Defines the position on index.',
          }),
          t.Null(),
        ]),
      ),
      ProductClusterId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: null,
            title: 'ProductClusterId',
            description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
          }),
          t.Null(),
        ]),
      ),
      TimeZone: t.Optional(
        t.String({
          example: 'E. South America Standard Time',
          title: 'TimeZone',
          description: 'Name of Time Zone.',
        }),
      ),
    }),
  ),
  UpdateSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateSellerResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Seller archive ID.' }),
          t.Null(),
        ]),
      ),
      CNPJ: t.Optional(t.String({ description: 'Company registration number.' })),
      CSCIdentification: t.Optional(t.String({ description: 'CSC identification.' })),
      CatalogSystemEndpoint: t.Optional(
        t.String({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: t.Optional(
        t.String({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: t.Optional(
        t.String({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: t.Optional(
        t.String({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: t.Optional(
        t.String({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: t.Optional(
        t.String({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: t.Optional(
        t.Union([
          t.String({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          }),
          t.Null(),
        ]),
      ),
      FulfillmentSellerId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'If the selle is active (`true`) or not (`false`).' }),
      ),
      IsBetterScope: t.Optional(
        t.Boolean({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: t.Optional(
        t.String({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: t.Optional(
        t.String({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: t.Optional(t.Union([t.String({ description: 'Seller password.' }), t.Null()])),
      ProductCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: t.Optional(
        t.String({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Seller type.' })),
      TrustPolicy: t.Optional(
        t.String({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: t.Optional(t.Union([t.String({ description: 'Seller URL logo.' }), t.Null()])),
      UseHybridPaymentOptions: t.Optional(
        t.Boolean({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        }),
      ),
      UserName: t.Optional(t.Union([t.String({ description: 'Seller username.' }), t.Null()])),
    },
    {
      example: {
        ArchiveId: null,
        CNPJ: '12035072751',
        CSCIdentification: 'pedrostore',
        CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        CategoryCommissionPercentage:
          '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        DeliveryPolicy: '',
        Description: '',
        Email: 'breno@breno.com',
        ExchangeReturnPolicy: '',
        FreightCommissionPercentage: 0,
        FulfillmentEndpoint:
          'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
        FulfillmentSellerId: null,
        IsActive: true,
        IsBetterScope: false,
        MerchantName: '',
        Name: 'pedrostore',
        Password: null,
        ProductCommissionPercentage: 0,
        SecutityPrivacyPolicy: '',
        SellerId: 'pedrostore',
        SellerType: 1,
        TrustPolicy: 'Default',
        UrlLogo: null,
        UseHybridPaymentOptions: false,
        UserName: null,
      },
      title: '',
    },
  ),
  CreateSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateSellerResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Seller archive ID.' }),
          t.Null(),
        ]),
      ),
      CNPJ: t.Optional(t.String({ description: 'Company registration number.' })),
      CSCIdentification: t.Optional(t.String({ description: 'CSC identification.' })),
      CatalogSystemEndpoint: t.Optional(
        t.String({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: t.Optional(
        t.String({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: t.Optional(
        t.String({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: t.Optional(
        t.String({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: t.Optional(
        t.String({ description: 'Email of the admin responsible for the seller. ' }),
      ),
      ExchangeReturnPolicy: t.Optional(
        t.String({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: t.Optional(
        t.Union([
          t.String({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          }),
          t.Null(),
        ]),
      ),
      FulfillmentSellerId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'If the selle is active (`true`) or not (`false`).' }),
      ),
      IsBetterScope: t.Optional(
        t.Boolean({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: t.Optional(
        t.String({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: t.Optional(
        t.String({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: t.Optional(t.Union([t.String({ description: 'Seller password.' }), t.Null()])),
      ProductCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: t.Optional(
        t.String({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Seller type.' })),
      TrustPolicy: t.Optional(
        t.String({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: t.Optional(t.Union([t.String({ description: 'Seller URL logo.' }), t.Null()])),
      UseHybridPaymentOptions: t.Optional(
        t.Boolean({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: t.Optional(t.Union([t.String({ description: 'Seller username.' }), t.Null()])),
    },
    {
      example: {
        ArchiveId: null,
        CNPJ: '12035072751',
        CSCIdentification: 'pedrostore',
        CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        CategoryCommissionPercentage:
          '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        DeliveryPolicy: '',
        Description: '',
        Email: 'breno@breno.com',
        ExchangeReturnPolicy: '',
        FreightCommissionPercentage: 0,
        FulfillmentEndpoint:
          'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
        FulfillmentSellerId: null,
        IsActive: true,
        IsBetterScope: false,
        MerchantName: '',
        Name: 'pedrostore',
        Password: null,
        ProductCommissionPercentage: 0,
        SecutityPrivacyPolicy: '',
        SellerId: 'pedrostore',
        SellerType: 1,
        TrustPolicy: 'Default',
        UrlLogo: null,
        UseHybridPaymentOptions: false,
        UserName: null,
      },
      title: '',
    },
  ),
  SellerListQuery: t.Object({
    sc: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    sellerType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    isBetterScope: t.Optional(t.Boolean({ example: false })),
  }),
  SellerListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SellerListResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Seller archive ID.' }),
          t.Null(),
        ]),
      ),
      CNPJ: t.Optional(t.String({ description: 'Company registration number.' })),
      CSCIdentification: t.Optional(t.String({ description: 'CSC identification.' })),
      CatalogSystemEndpoint: t.Optional(
        t.String({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: t.Optional(
        t.String({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: t.Optional(
        t.String({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: t.Optional(
        t.String({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: t.Optional(
        t.String({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: t.Optional(
        t.String({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: t.Optional(
        t.Union([
          t.String({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          }),
          t.Null(),
        ]),
      ),
      FulfillmentSellerId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'If the selle is active (`true`) or not (`false`).' }),
      ),
      IsBetterScope: t.Optional(
        t.Boolean({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: t.Optional(
        t.String({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: t.Optional(
        t.String({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: t.Optional(t.Union([t.String({ description: 'Seller password.' }), t.Null()])),
      ProductCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: t.Optional(
        t.String({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Seller type.' })),
      TrustPolicy: t.Optional(
        t.String({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: t.Optional(t.Union([t.String({ description: 'Seller URL logo.' }), t.Null()])),
      UseHybridPaymentOptions: t.Optional(
        t.Boolean({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
        }),
      ),
      UserName: t.Optional(t.Union([t.String({ description: 'Seller username.' }), t.Null()])),
    },
    {
      example: {
        ArchiveId: null,
        CNPJ: '12035072751',
        CSCIdentification: 'pedrostore',
        CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        CategoryCommissionPercentage:
          '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        DeliveryPolicy: '',
        Description: '',
        Email: 'breno@breno.com',
        ExchangeReturnPolicy: '',
        FreightCommissionPercentage: 0,
        FulfillmentEndpoint:
          'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
        FulfillmentSellerId: null,
        IsActive: true,
        IsBetterScope: false,
        MerchantName: '',
        Name: 'pedrostore',
        Password: null,
        ProductCommissionPercentage: 0,
        SecutityPrivacyPolicy: '',
        SellerId: 'pedrostore',
        SellerType: 1,
        TrustPolicy: 'Default',
        UrlLogo: null,
        UseHybridPaymentOptions: false,
        UserName: null,
      },
      title: '',
    },
  ),
  GetSellerbyIdParams: t.Object({ sellerId: t.String({ example: 'pedrostore' }) }),
  GetSellerbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSellerbyIdResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Seller archive ID.' }),
          t.Null(),
        ]),
      ),
      CNPJ: t.Optional(t.String({ description: 'Company registration number.' })),
      CSCIdentification: t.Optional(t.String({ description: 'CSC identification.' })),
      CatalogSystemEndpoint: t.Optional(
        t.String({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: t.Optional(
        t.String({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: t.Optional(
        t.String({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: t.Optional(
        t.String({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: t.Optional(
        t.String({ description: 'Email of the admin responsible for the seller.' }),
      ),
      ExchangeReturnPolicy: t.Optional(
        t.String({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: t.Optional(
        t.Union([
          t.String({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          }),
          t.Null(),
        ]),
      ),
      FulfillmentSellerId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'If the selle is active (`true`) or not (`false`).' }),
      ),
      IsBetterScope: t.Optional(
        t.Boolean({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: t.Optional(
        t.String({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: t.Optional(
        t.String({
          description:
            "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
        }),
      ),
      Password: t.Optional(t.Union([t.String({ description: 'Seller password.' }), t.Null()])),
      ProductCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: t.Optional(
        t.String({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Seller type.' })),
      TrustPolicy: t.Optional(
        t.String({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: t.Optional(t.String({ description: 'Seller URL logo.' })),
      UseHybridPaymentOptions: t.Optional(
        t.Boolean({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: t.Optional(t.Union([t.String({ description: 'Seller username.' }), t.Null()])),
    },
    {
      example: {
        ArchiveId: null,
        CNPJ: '12035072751',
        CSCIdentification: 'pedrostore',
        CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        CategoryCommissionPercentage:
          '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        DeliveryPolicy: '',
        Description: '',
        Email: 'breno@breno.com',
        ExchangeReturnPolicy: '',
        FreightCommissionPercentage: 0,
        FulfillmentEndpoint:
          'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
        FulfillmentSellerId: null,
        IsActive: true,
        IsBetterScope: false,
        MerchantName: '',
        Name: 'pedrostore',
        Password: null,
        ProductCommissionPercentage: 0,
        SecutityPrivacyPolicy: '',
        SellerId: 'pedrostore',
        SellerType: 1,
        TrustPolicy: 'Default',
        UrlLogo: '',
        UseHybridPaymentOptions: false,
        UserName: null,
      },
      title: '',
      description: 'Object with information of all sellers in the store.',
    },
  ),
  GetSellersbyIdParams: t.Object({ sellerId: t.String({ example: 'pedrostore' }) }),
  GetSellersbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSellersbyIdResponse200: t.Object(
    {
      ArchiveId: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: 'Seller archive ID.' }),
          t.Null(),
        ]),
      ),
      CNPJ: t.Optional(t.String({ description: 'Company registration number.' })),
      CSCIdentification: t.Optional(t.String({ description: 'CSC identification.' })),
      CatalogSystemEndpoint: t.Optional(
        t.String({
          description:
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
        }),
      ),
      CategoryCommissionPercentage: t.Optional(
        t.String({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      DeliveryPolicy: t.Optional(
        t.String({
          description:
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
        }),
      ),
      Description: t.Optional(
        t.String({
          description:
            'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
        }),
      ),
      Email: t.Optional(
        t.Union([
          t.String({ description: 'Email of the admin responsible for the seller. ' }),
          t.Null(),
        ]),
      ),
      ExchangeReturnPolicy: t.Optional(
        t.String({
          description:
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
        }),
      ),
      FreightCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      FulfillmentEndpoint: t.Optional(
        t.Union([
          t.String({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
          }),
          t.Null(),
        ]),
      ),
      FulfillmentSellerId: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
          }),
          t.Null(),
        ]),
      ),
      IsActive: t.Optional(
        t.Boolean({ description: 'If the selle is active (`true`) or not (`false`).' }),
      ),
      IsBetterScope: t.Optional(
        t.Boolean({
          description:
            'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
        }),
      ),
      MerchantName: t.Optional(
        t.String({
          description:
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
        }),
      ),
      Name: t.Optional(
        t.Union([
          t.String({
            description:
              "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
          }),
          t.Null(),
        ]),
      ),
      Password: t.Optional(t.Union([t.String({ description: 'Seller password.' }), t.Null()])),
      ProductCommissionPercentage: t.Optional(
        t.Number({
          description:
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
        }),
      ),
      SecutityPrivacyPolicy: t.Optional(
        t.String({
          description:
            'Text describing the security policy previously agreed between the marketplace and the seller.',
        }),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
        }),
      ),
      SellerType: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Seller type.' })),
      TrustPolicy: t.Optional(
        t.String({
          description:
            "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
        }),
      ),
      UrlLogo: t.Optional(t.String({ description: 'Seller URL logo.' })),
      UseHybridPaymentOptions: t.Optional(
        t.Boolean({
          description:
            'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
        }),
      ),
      UserName: t.Optional(t.Union([t.String({ description: 'Seller username.' }), t.Null()])),
    },
    {
      example: {
        ArchiveId: null,
        CNPJ: '12035072751',
        CSCIdentification: 'pedrostore',
        CatalogSystemEndpoint: 'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
        CategoryCommissionPercentage:
          '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
        DeliveryPolicy: '',
        Description: '',
        Email: 'breno@breno.com',
        ExchangeReturnPolicy: '',
        FreightCommissionPercentage: 0,
        FulfillmentEndpoint:
          'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
        FulfillmentSellerId: null,
        IsActive: true,
        IsBetterScope: false,
        MerchantName: '',
        Name: 'pedrostore',
        Password: null,
        ProductCommissionPercentage: 0,
        SecutityPrivacyPolicy: '',
        SellerId: 'pedrostore',
        SellerType: 1,
        TrustPolicy: 'Default',
        UrlLogo: '',
        UseHybridPaymentOptions: false,
        UserName: null,
      },
      title: '',
      description: 'Object with information of all sellers in the store.',
    },
  ),
  AssociateattachmentstoSKUHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AssociateattachmentstoSKUBody: t.Object({
    AttachmentNames: t.Array(
      t.String({ example: 'T-Shirt Customization', description: 'Attachment Name.' }),
      {
        description:
          'Array with all the names of the attachments that you need to associate to the SKU.',
      },
    ),
    SkuId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Unique identifier of the SKU.',
    }),
  }),
  GetSKUcomplementsbytypeParams: t.Object({
    parentSkuId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    type: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  GetSKUcomplementsbytypeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUcomplementsbytypeResponse200: t.Object(
    {
      ComplementSkuIds: t.Array(
        t.Integer({
          maximum: 9007199254740991,
          example: 7,
          title: '',
          description: 'SKU Complement ID.',
        }),
        { example: [7], title: 'ComplementSkuIds', description: 'Array with SKU complements IDs.' },
      ),
      ParentSkuId: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'ParentSkuId',
        description: 'ID of the Parent SKU, where the Complement is inserted.',
      }),
      Type: t.String({
        example: '1',
        title: 'Type',
        description:
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
      }),
    },
    { example: { ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }, title: '' },
  ),
  SkulistbyProductIdParams: t.Object({
    productId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  SkulistbyProductIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkulistbyProductIdResponse200: t.Array(SkulistbyProductIdSchema, {
    example: [
      {
        ActivateIfPossible: true,
        ApprovedAdminId: 123,
        CommercialConditionId: 1,
        CubicWeight: 0.2,
        DateUpdated: '2015-11-06T19:10:00',
        EditionAdminId: 123,
        EditionSkuId: null,
        EstimatedDateArrival: null,
        FlagKitItensSellApart: false,
        Height: 8,
        Id: 2000035,
        InternalNote: null,
        IsActive: true,
        IsDynamicKit: null,
        IsGiftCardRecharge: null,
        IsInventoried: null,
        IsKit: false,
        IsPersisted: true,
        IsRemoved: false,
        IsTransported: null,
        Length: 8,
        ManufacturerCode: '',
        MeasurementUnit: 'un',
        ModalId: 1,
        ModalType: null,
        Name: '33 - Preto',
        Position: 0,
        ProductId: 2000024,
        RealHeight: null,
        RealLength: null,
        RealWeightKg: null,
        RealWidth: null,
        RefId: '',
        ReferenceStockKeepingUnitId: null,
        RewardValue: 0.01,
        SupplierCode: null,
        UnitMultiplier: 2,
        WeightKg: 340,
        Width: 15,
      },
    ],
  }),
  SkubyAlternateIdParams: t.Object({
    alternateId: t.Integer({ maximum: 9007199254740991, example: 10 }),
  }),
  SkubyAlternateIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkubyEANParams: t.Object({ ean: t.String() }),
  SkubyEANHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuContextParams: t.Object({ skuId: t.Integer({ maximum: 9007199254740991, example: 2001773 }) }),
  SkuContextQuery: t.Object({
    sc: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  SkuContextHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuIdbyRefIdParams: t.Object({ refId: t.String({ example: '0001' }) }),
  SkuIdbyRefIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SkuIdbyRefIdResponse200: t.String({ example: '1', description: 'SKU ID.' }),
  ListallSKUIDsQuery: t.Object({
    page: t.Integer({ maximum: 9007199254740991, example: 1 }),
    pagesize: t.Integer({ maximum: 9007199254740991, example: 25 }),
  }),
  ListallSKUIDsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ListallSKUIDsResponse200: t.Array(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'SKU ID.',
    }),
    {
      example: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      description: 'Array composed by SKU IDs, in the search context.',
    },
  ),
  getApiCatalog_systemPvtSkuStockkeepingunitidsbysaleschannelQuery: t.Object({
    sc: t.Integer({ maximum: 9007199254740991, example: 1 }),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    onlyAssigned: t.Optional(t.Boolean({ example: true })),
  }),
  getApiCatalog_systemPvtSkuStockkeepingunitidsbysaleschannelHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  getApiCatalog_systemPvtSkuStockkeepingunitidsbysaleschannelResponse200: t.Array(
    t.Integer({ maximum: 9007199254740991, example: 1 }),
    { title: 'data', description: 'List of SKU IDs of the Trade Policy.' },
  ),
  postApiCatalog_systemPvtSkusellerChangenotificationBySellerIdBySellerSkuIdParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  postApiCatalog_systemPvtSkusellerChangenotificationBySellerIdBySellerSkuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ChangeNotificationParams: t.Object({ sellerId: t.String({ example: '10' }) }),
  ChangeNotificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteSKUsellerassociationParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  DeleteSKUsellerassociationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUsellerParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  GetSKUsellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUsellerResponse200: t.Object(
    {
      IsActive: t.Boolean({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: t.Boolean({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: t.Boolean({ description: 'Defines if the seller is removed.' }),
      RequestedUpdateDate: t.Union([
        t.String({
          description:
            'Date when an SKU binding update was requested for the last time, in UTC format.',
        }),
        t.Null(),
      ]),
      SellerId: t.String({
        description:
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
      SellerStockKeepingUnitId: t.String({ description: 'SKU seller ID.' }),
      SkuSellerId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "SKU ID in the seller's store.",
      }),
      StockKeepingUnitId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SKU ID in the VTEX marketplace.',
      }),
      UpdateDate: t.String({
        description: 'Date when the SKU binding was updated for the last time, in UTC format.',
      }),
    },
    {
      example: {
        IsActive: true,
        IsPersisted: true,
        IsRemoved: false,
        RequestedUpdateDate: null,
        SellerId: 'myseller',
        SellerStockKeepingUnitId: '502',
        SkuSellerId: 799,
        StockKeepingUnitId: 50,
        UpdateDate: '2018-10-11T04:52:42.1',
      },
    },
  ),
  SpecificationsInsertFieldUpdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsInsertFieldUpdateResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Specification field ID.',
  }),
  SpecificationsInsertFieldHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsInsertFieldResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Specification field ID.',
  }),
  SpecificationsUpdateFieldValueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsUpdateFieldValueResponse200: t.String({ description: 'Status of the request.' }),
  SpecificationsInsertFieldValueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsInsertFieldValueResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      ),
      FieldValueId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Field Value Name.' })),
      Position: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: t.Optional(t.String({ description: 'Specification Field Value Description.' })),
    },
    { title: '' },
  ),
  SpecificationsGetFieldValueParams: t.Object({ fieldValueId: t.String({ example: '143' }) }),
  SpecificationsGetFieldValueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsGetFieldValueResponse200: t.Object(
    {
      FieldId: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Specification Field ID.' }),
      ),
      FieldValueId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value ID.',
        }),
      ),
      IsActive: t.Optional(
        t.Boolean({
          description:
            'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
        }),
      ),
      Name: t.Optional(t.String({ description: 'Specification Field Value Name.' })),
      Position: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specification Field Value Position.',
        }),
      ),
      Text: t.Optional(t.String({ description: 'Specification Field Value Description.' })),
    },
    { title: '' },
  ),
  SpecificationsGroupListbyCategoryParams: t.Object({ categoryId: t.String({ example: '1' }) }),
  SpecificationsGroupListbyCategoryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SpecificationsGroupListbyCategoryResponse200: t.Array(SpecificationsGroupSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
