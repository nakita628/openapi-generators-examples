import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AttachmentRequestSchema,
  AttachmentResponseSchema,
  BrandCreateUpdateSchema,
  BrandGetSchema,
  CategorySchema,
  CategorySpecificationSchema,
  CreateCategoryRequestSchema,
  CreateSellerRequestSchema,
  GetCategoryTreeSchema,
  GetSKUAltIDSchema,
  GetSKUandContextSchema,
  GetSpecFieldValueSchema,
  GetorUpdateProductSpecificationSchema,
  SKUFileURLSchema,
  SKUServiceSchema,
  SKUServiceTypeRequestSchema,
  SKUServiceTypeResponseSchema,
  SKUServiceValueRequestSchema,
  SKUServiceValueResponseSchema,
  SKUSpecificationResponseSchema,
  SkuComplementSchema,
  SkuKitSchema,
  SkulistbyProductIdSchema,
  SpecificationGroupInsertRequestSchema,
  SpecificationsGroupSchema,
  SpecificationsInsertFieldRequestSchema,
  SpecificationsInsertFieldUpdateRequestSchema,
  SpecificationsInsertFieldValueRequestSchema,
  SpecificationsUpdateFieldValueRequestSchema,
  SupplierRequestSchema,
  SupplierResponseSchema,
  UpdateSellerRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/addon/pvt/giftlist/get/:listId',
    describeRoute({
      description: 'Retrieves information about a Gift List by its ID.',
      operationId: 'GetGiftList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'IsPublic?': type('boolean').describe('Defines if the gift list is public.'),
                  'address?': type('string | null').describe('Address of the gift list.'),
                  'dateCreated?': type('string').describe('Date when the gift list was created.'),
                  'eventCity?': type('string').describe(
                    'City of the event associated with the Gift List.',
                  ),
                  'eventDate?': type('string').describe(
                    'Date of the event associated with the Gift List.',
                  ),
                  'eventLocation?': type('string').describe(
                    'Location of the event associated with the Gift List.',
                  ),
                  'eventState?': type('string').describe(
                    'State of the event associated with the Gift List.',
                  ),
                  'fileId?': type('number.integer | null').describe('File ID.'),
                  'fileUrl?': type('string | null').describe('File URL.'),
                  'giftCardId?': type('number.integer').describe('Gift Card ID.'),
                  'giftCardRechargeSkuId?': type('number.integer | null').describe(
                    'ID of the SKU that recharges the gift card.',
                  ),
                  'giftListId?': type('number.integer').describe('Gift List ID.'),
                  'giftListMembers?': type(
                    type({
                      'clientId?': type('string | null').describe('Client ID.'),
                      'giftListId?': type('number.integer').describe('Gift List ID.'),
                      'giftListMemberId?': type('number.integer').describe('Gift List member ID.'),
                      'isActive?': type('boolean').describe(
                        'Defines if the Gift List user is active or not.',
                      ),
                      'isAdmin?': type('boolean').describe(
                        'Defines if the Gift List member is an administrator of the Gift List or not.',
                      ),
                      'name?': type('string').describe('Name of the Gift List member.'),
                      'surname?': type('string').describe('Surname of the Gift List member.'),
                      'text1?': type('string | null').describe('Complementary text.'),
                      'text2?': type('string | null').describe('Complementary text.'),
                      'title?': type('string | null').describe('Title of the Gift List member.'),
                      'userId?': type('string').describe('User ID.'),
                    }).describe('Object with information about each gift list member.'),
                  )
                    .array()
                    .describe('Array of members of the gift list.'),
                  'giftListSkuIds?': type(type('string').describe('SKU ID.'))
                    .array()
                    .describe('Array with the IDs of SKUs that are part of the gift list.'),
                  'giftListTypeId?': type('number.integer').describe('Gift List Type ID.'),
                  'giftListTypeName?': type('string').describe('Gift List Type name.'),
                  'isActive?': type('boolean').describe('Defines if the gift list is active.'),
                  'isAddressOk?': type('boolean').describe(
                    'Validates the address of the gift list.',
                  ),
                  'memberNames?': type('string').describe('Name of the members of the gift list.'),
                  'message?': type('string').describe('Gift List message.'),
                  'name?': type('string').describe('Gift List name.'),
                  'profileSystemUserAddressName?': type('string').describe(
                    "Name of the user's address.",
                  ),
                  'profileSystemUserId?': type('string').describe('User ID on Profile System.'),
                  'shipsToOwner?': type('boolean').describe(
                    'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
                  ),
                  'telemarketingId?': type('number.integer | null').describe('Telemarketing ID.'),
                  'telemarketingObservation?': type('string').describe(
                    'Telemarketing observation.',
                  ),
                  'urlFolder?': type('string').describe(
                    'Slug of the gift list that will be part of its URL.',
                  ),
                  'userId?': type('string').describe('User ID.'),
                  'version?': type('number.integer').describe('Version of the gift list.'),
                }).describe('Object with information about the Gift List.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Gift List',
      tags: ['Gift List'],
    }),
    validator(
      'param',
      type({
        listId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/addon/pvt/review/GetProductRate/:productId',
    describeRoute({
      deprecated: false,
      description: "Retrieves the review rate of a product by this product's ID.",
      operationId: 'ReviewRateProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number').describe('Review rate numeber.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product Review Rate by Product ID',
      tags: ['Product'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/attachment',
    describeRoute({
      description:
        'Creates a new SKU attachment.\r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create attachment',
      tags: ['Attachment'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    describeRoute({
      description:
        'Gets information about a registered attachment. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get attachment',
      tags: ['Attachment'],
    }),
    validator('param', type({ attachmentid: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/attachment/:attachmentid',
    describeRoute({
      description:
        'Updates a previously existing SKU attachment with new information. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update attachment',
      tags: ['Attachment'],
    }),
    validator('param', type({ attachmentid: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', AttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    describeRoute({
      description: 'Deletes a previously existing SKU attachment.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete attachment',
      tags: ['Attachment'],
    }),
    validator('param', type({ attachmentid: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/attachments',
    describeRoute({
      description:
        'Retrieves information about all registered attachments. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Page": 1,\r\n    "Size": 11,\r\n    "TotalRows": 11,\r\n    "TotalPage": 1,\r\n    "Data": [\r\n        {\r\n            "Id": 1,\r\n            "Name": "Acessórios do bicho",\r\n            "IsRequired": true,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "extra",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[0-3]#1[1-2][1]pricetable1;#3[0-2][0]pricetable2;#5[0-2][0]pricetable3"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 2,\r\n            "Name": "Sobrenome",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 3,\r\n            "Name": "Assinatura Teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": " vtex.subscription.key.frequency",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1 day, 7 day, 1 month, 6 month"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.validity.begin",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.validity.end",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "31"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.purchaseday",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1, 2, 20, 31"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 5,\r\n            "Name": "teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 6,\r\n            "Name": "teste2",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 7,\r\n            "Name": "vtex.subscription.teste3",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 8,\r\n            "Name": "teste api nova",\r\n            "IsRequired": true,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "Basic teste",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n                },\r\n                {\r\n                    "FieldName": "teste",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 9,\r\n            "Name": "vtex.subscription.teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 10,\r\n            "Name": "Montagens",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 11,\r\n            "Name": "vtex.subscription.subscription",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "vtex.subscription.key.frequency",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "1 month"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.purchaseday",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "1,15,28"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 12,\r\n            "Name": "T-Shirt Customization",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "T-Shirt Name",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "[]"\r\n                }\r\n            ]\r\n        }\r\n    ]\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'Data?': type(AttachmentResponseSchema)
                    .array()
                    .describe('Array containing attachments data.'),
                  'Page?': type('number.integer').describe('Current page of results.'),
                  'Size?': type('number.integer').describe(
                    'Total number of results in the current page.',
                  ),
                  'TotalPage?': type('number.integer').describe(
                    'Total number of pages with results.',
                  ),
                  'TotalRows?': type('number.integer').describe(
                    'Total number of rows with results.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all attachments',
      tags: ['Attachment'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/brand',
    describeRoute({
      description:
        'Creates a new Brand.\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Active: true,
                AdWordsRemarketingCode: '',
                Id: 2000013,
                Keywords: 'orma',
                LinkId: 'orma-carbon',
                LomadeeCampaignCode: '',
                MenuHome: true,
                Name: 'Orma Carbon',
                Score: null,
                SiteTitle: 'Orma Carbon',
                Text: 'Orma Carbon',
              },
              schema: resolver(BrandCreateUpdateSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Brand',
      tags: ['Brand'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    describeRoute({
      description:
        'Retrieves information about a specific Brand and its context.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Active: true,
                AdWordsRemarketingCode: '',
                Id: 2000013,
                Keywords: 'orma',
                LinkId: 'orma-carbon',
                LomadeeCampaignCode: '',
                MenuHome: true,
                Name: 'Orma Carbon',
                Score: null,
                SiteTitle: 'Orma Carbon',
                Text: 'Orma Carbon',
              },
              schema: resolver(BrandCreateUpdateSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand and context',
      tags: ['Brand'],
    }),
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/brand/:brandId',
    describeRoute({
      description:
        'Updates a previously existing Brand.\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Active: true,
                AdWordsRemarketingCode: '',
                Id: 2000013,
                Keywords: 'orma',
                LinkId: 'orma-carbon',
                LomadeeCampaignCode: '',
                MenuHome: true,
                Name: 'Orma Carbon',
                Score: null,
                SiteTitle: 'Orma Carbon',
                Text: 'Orma Carbon',
              },
              schema: resolver(BrandCreateUpdateSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Brand',
      tags: ['Brand'],
    }),
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', BrandCreateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    describeRoute({
      description: 'Deletes an existing Brand.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Brand',
      tags: ['Brand'],
    }),
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/category',
    describeRoute({
      description:
        'Creates a new Category.\r\n\r\nIf there is a need to create a new category with a specific custom ID, specify the `Id` (integer) in the request. Otherwise, VTEX will generate the ID automatically.\r\n\r\n## Request body example (automatically generated ID)\r\n\r\n```json\r\n{\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Request body example (custom ID)\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActiveStoreFrontLink: true,
                AdWordsRemarketingCode: '',
                Description:
                  'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
                FatherCategoryId: null,
                GlobalCategoryId: 3367,
                HasChildren: true,
                Id: 1,
                IsActive: true,
                Keywords: 'Kitchen, Laundry, Appliances',
                LinkId: 'Alimentacao',
                LomadeeCampaignCode: '',
                Name: 'Home Appliances',
                Score: null,
                ShowBrandFilter: true,
                ShowInStoreFront: true,
                StockKeepingUnitSelectionMode: 'LIST',
                Title: 'Home Appliances',
              },
              schema: resolver(CategorySchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Category',
      tags: ['Category'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', CreateCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    describeRoute({
      description:
        'Retrieves general information about a Category. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 3367,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActiveStoreFrontLink: true,
                AdWordsRemarketingCode: '',
                Description:
                  'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
                FatherCategoryId: null,
                GlobalCategoryId: 3367,
                HasChildren: true,
                Id: 1,
                IsActive: true,
                Keywords: 'Kitchen, Laundry, Appliances',
                LinkId: 'Alimentacao',
                LomadeeCampaignCode: '',
                Name: 'Home Appliances',
                Score: null,
                ShowBrandFilter: true,
                ShowInStoreFront: true,
                StockKeepingUnitSelectionMode: 'LIST',
                Title: 'Home Appliances',
              },
              schema: resolver(CategorySchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Category by ID',
      tags: ['Category'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/category/:categoryId',
    describeRoute({
      description:
        'Updates a previously existing Category.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActiveStoreFrontLink: true,
                AdWordsRemarketingCode: '',
                Description:
                  'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
                FatherCategoryId: null,
                GlobalCategoryId: 3367,
                HasChildren: true,
                Id: 1,
                IsActive: true,
                Keywords: 'Kitchen, Laundry, Appliances',
                LinkId: 'Alimentacao',
                LomadeeCampaignCode: '',
                Name: 'Home Appliances',
                Score: null,
                ShowBrandFilter: true,
                ShowInStoreFront: true,
                StockKeepingUnitSelectionMode: 'LIST',
                Title: 'Home Appliances',
              },
              schema: resolver(CategorySchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Category',
      tags: ['Category'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        ActiveStoreFrontLink: type('boolean').describe(
          'If true, the Category link becomes active in store.',
        ),
        AdWordsRemarketingCode: type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        Description: type('string').describe(
          'Text used in meta description tag for Category page.',
        ),
        FatherCategoryId: type('number.integer | null').describe(
          'ID of the parent category, apply in case of category and subcategory.',
        ),
        GlobalCategoryId: type('number.integer').describe('Google Global Category ID.'),
        IsActive: type('boolean').describe(
          'If true, the Category page becomes available in store.',
        ),
        Keywords: type('string').describe('Substitute words for the Category.'),
        LomadeeCampaignCode: type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        Name: type('string').describe('Category name.'),
        Score: type('number.integer').describe('Score for search sorting order.'),
        ShowBrandFilter: type('boolean').describe(
          'If true, the Category page displays a Brand filter.',
        ),
        ShowInStoreFront: type('boolean').describe(
          'If true, the Category is shown in the top and side menu.',
        ),
        StockKeepingUnitSelectionMode: type('string').describe(
          'Defines how the SKU will be exhibited',
        ),
        Title: type('string').describe('Text used in title tag for Category page.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nCreates a new Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Winter",\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'DateFrom?': type('string').describe('Initial value date for the Collection.'),
                  'DateTo?': type('string').describe('Final value date for the Collection.'),
                  'Description?': type('string | null').describe('Collection description.'),
                  'Highlight?': type('boolean').describe(
                    'Defines if the Collection is highlighted or not.',
                  ),
                  'Id?': type('number.integer').describe('Collection ID.'),
                  'Name?': type('string').describe('Collection Name.'),
                  'Searchable?': type('boolean').describe(
                    'Defines if the Collection is searchable or not.',
                  ),
                  'TotalProducts?': type('number.integer').describe(
                    'Total quantity of products in the collection.',
                  ),
                  'Type?': type('string').describe('Type of collection.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Collection',
      tags: ['Legacy Collection'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not.'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/',
    describeRoute({
      deprecated: false,
      description: 'Creates a new collection.',
      operationId: 'POST-CreateCollection',
      responses: { '200': { description: 'OK' } },
      summary: 'Create Collection',
      tags: ['Collection Beta'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        DateFrom: type('string').describe(
          'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
        ),
        DateTo: type('string').describe('Collection end date and time.'),
        Description: type('string').describe(
          "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
        ),
        Highlight: type('boolean').describe(
          'Option if you want the collection to highlight specific products using a tag.',
        ),
        Name: type('string').describe("Collection's Name."),
        Searchable: type('boolean').describe(
          'Option making the collection searchable in the store.',
        ),
        TotalProducts: 'unknown',
        Type: 'unknown',
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
    describeRoute({
      description: 'Retrieves a list of Collection IDs of the inactive Collections.',
      operationId: 'GET-AllInactiveCollections',
      responses: { '200': { description: 'OK' } },
      summary: 'Get All Inactive Collections',
      tags: ['Collection Beta'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    describeRoute({
      description:
        'Imports a sample of the imported XLS file. You need to save the response file to your device.',
      operationId: 'GET-Importfileexample',
      responses: { '200': { description: 'OK' } },
      summary: 'Import Collection file example',
      tags: ['Collection Beta'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves general information of a Collection.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'DateFrom?': type('string').describe('Initial value date for the Collection.'),
                  'DateTo?': type('string').describe('Final value date for the Collection.'),
                  'Description?': type('string | null').describe('Collection description.'),
                  'Highlight?': type('boolean').describe(
                    'Defines if the Collection is highlighted or not.',
                  ),
                  'Id?': type('number.integer').describe('Collection ID.'),
                  'Name?': type('string').describe('Collection Name.'),
                  'Searchable?': type('boolean').describe(
                    'Defines if the Collection is searchable or not.',
                  ),
                  'TotalProducts?': type('number.integer').describe(
                    'Total quantity of products in the collection.',
                  ),
                  'Type?': type('string').describe('Type of collection.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Collection',
      tags: ['Legacy Collection'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/collection/:collectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nUpdates a previously created Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Winter",\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'DateFrom?': type('string').describe('Initial value date for the Collection.'),
                  'DateTo?': type('string').describe('Final value date for the Collection.'),
                  'Description?': type('string | null').describe('Collection description.'),
                  'Highlight?': type('boolean').describe(
                    'Defines if the Collection is highlighted or not.',
                  ),
                  'Id?': type('number.integer').describe('Collection ID.'),
                  'Name?': type('string').describe('Collection Name.'),
                  'Searchable?': type('boolean').describe(
                    'Defines if the Collection is searchable or not.',
                  ),
                  'TotalProducts?': type('number.integer').describe(
                    'Total quantity of products in the collection.',
                  ),
                  'Type?': type('string').describe('Type of collection.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Collection',
      tags: ['Legacy Collection'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        DateFrom: type('string').describe('Initial value date for the Collection.'),
        DateTo: type('string').describe('Final value date for the Collection.'),
        Highlight: type('boolean').describe('Defines if the Collection is highlighted or not'),
        Name: type('string').describe('Collection Name.'),
        Searchable: type('boolean').describe('Defines if the Collection is searchable or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a previously existing Collection.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Collection',
      tags: ['Legacy Collection'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/position',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nEdits the position of an SKU that already exists in the Subcollection,  which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n     "skuId": 1,\r\n     "position": 1,\r\n     "subCollectionId": 17\r\n}\r\n```',
      responses: { '200': { description: 'OK' } },
      summary: 'Reposition SKU on the Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        position: type('number.integer').describe('SKU position.'),
        skuId: type('number.integer').describe('SKU ID.'),
        subCollectionId: type('number.integer').describe('Subcollection ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    describeRoute({
      description: 'Retrieves information about the products from a collection.',
      operationId: 'GET-Productsfromacollection',
      responses: { '200': { description: 'OK' } },
      summary: 'Get products from a collection',
      tags: ['Collection Beta'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Filter?': 'string',
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'CategoryId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'BrandId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SupplierId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SalesChannelId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReleaseFrom?': 'string',
        'ReleaseTo?': 'string',
        'SpecificationProduct?': 'string',
        'SpecificationFieldId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    describeRoute({
      description:
        'Removes products from a collection from the request body file. The file must be an imported template.',
      operationId: 'POST-Removeproductsbyimportfile',
      responses: { '200': { description: 'OK' } },
      summary: 'Remove products from Collection by imported file',
      tags: ['Collection Beta'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'form',
      type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importinsert',
    describeRoute({
      description:
        'Adds products to a collection from the request body file. The file must be an imported template.',
      operationId: 'POST-Addproductsbyimportfile',
      responses: { '200': { description: 'OK' } },
      summary: 'Add products to Collection by imported file',
      tags: ['Collection Beta'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'form',
      type({
        'file?': type('unknown').describe(
          'XLS file with information about products to be added to a Collection. The file must be an imported template from [Import Collection file example](https://developers.vtex.com/vtex-developer-docs/reference/get-importfileexample) endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/subcollection',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves all Subcollections given a Collection ID. A Subcollection is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 12,\r\n        "CollectionId": 149,\r\n        "Name": "Subcollection",\r\n        "Type": "Inclusive",\r\n        "PreSale": false,\r\n        "Release": true\r\n    },\r\n    {\r\n        "Id": 13,\r\n        "CollectionId": 149,\r\n        "Name": "Test",\r\n        "Type": "Exclusive",\r\n        "PreSale": true,\r\n        "Release": false\r\n    },\r\n    {\r\n        "Id": 14,\r\n        "CollectionId": 149,\r\n        "Name": "asdfghj",\r\n        "Type": "Inclusive",\r\n        "PreSale": false,\r\n        "Release": false\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  CollectionId: 151,
                  Id: 17,
                  Name: 'group 1',
                  PreSale: false,
                  Release: false,
                  Type: 'Inclusive',
                },
                {
                  CollectionId: 151,
                  Id: 18,
                  Name: 'group 2',
                  PreSale: false,
                  Release: false,
                  Type: 'Inclusive',
                },
              ],
              schema: resolver(
                type(
                  type({
                    'CollectionId?': type('number.integer').describe('Collection ID.'),
                    'Id?': type('number.integer').describe('Subcollection ID.'),
                    'Name?': type('string').describe('Subcollection Name.'),
                    'PreSale?': type('boolean').describe(
                      'Defines if the collection is on PreSale.',
                    ),
                    'Release?': type('boolean').describe(
                      'Defines if the collection is a new released one.',
                    ),
                    'Type?': type('string').describe(
                      'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Subcollection by Collection ID',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product',
    describeRoute({
      description:
        'This endpoint allows two types of request:\r\n\r\n**Type 1:** Creating a new Product as well as a new Category path (including subcategories) and a new Brand by using `CategoryPath` and `BrandName` parameters.\r\n\r\n**Type 2:** Creating a new Product given an existing `BrandId` and an existing `CategoryId`.\r\n\r\nWhen creating a product, regardless of the type of request, if there is a need to create a new product with a specific custom product ID, specify the `Id` (integer) in the request body. Otherwise, VTEX will generate the ID automatically.\r\n\r\n ## Request body examples\r\n\r\n ### Type 1\r\n\r\n Request to create a product, associating it to a new Category and a new Brand by using `CategoryPath` and `BrandName`:\r\n\r\n```json\r\n{\r\n    "Name": "Black T-Shirt",\r\n    "CategoryPath": "Mens/Clothing/T-Shirts",\r\n    "BrandName": "Nike",\r\n    "RefId": "31011706925",\r\n    "Title": "Black T-Shirt",\r\n    "LinkId": "tshirt-black",\r\n    "Description": "This is a cool Tshirt",\r\n    "ReleaseDate": "2022-01-01T00:00:00",\r\n    "IsVisible": true,\r\n    "IsActive": true,\r\n    "TaxCode": "",\r\n    "MetaTagDescription": "tshirt black",\r\n    "ShowWithoutStock": true,\r\n    "Score": 1\r\n}\r\n```\r\n\r\n ### Type 2\r\n\r\nRequest to create a product, associating it to an existing `CategoryId` and `BrandId`:\r\n\r\n```json\r\n{\r\n   "Name": "insert product test",\r\n   "DepartmentId": 1,\r\n   "CategoryId": 2,\r\n   "BrandId": 2000000,\r\n   "LinkId": "insert-product-test",\r\n   "RefId": "310117869",\r\n   "IsVisible": true,\r\n   "Description": "texto de descrição",\r\n   "DescriptionShort": "Utilize o CEP 04548-005 para frete grátis",\r\n   "ReleaseDate": "2019-01-01T00:00:00",\r\n   "KeyWords": "teste,teste2",\r\n   "Title": "product de teste",\r\n   "IsActive": true,\r\n   "TaxCode": "",\r\n   "MetaTagDescription": "tag test",\r\n   "SupplierId": 1,\r\n   "ShowWithoutStock": true,\r\n   "AdWordsRemarketingCode": null,\r\n   "LomadeeCampaignCode": null,\r\n   "Score": 1\r\n}\r\n```\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n   "Id": 52,\r\n   "Name": "insert product test",\r\n   "DepartmentId": 1,\r\n   "CategoryId": 2,\r\n   "BrandId": 2000000,\r\n   "LinkId": "insert-product-test",\r\n   "RefId": "310117869",\r\n   "IsVisible": true,\r\n   "Description": "texto de descrição",\r\n   "DescriptionShort": "Utilize o CEP 04548-005 para frete grátis",\r\n   "ReleaseDate": "2019-01-01T00:00:00",\r\n   "KeyWords": "teste,teste2",\r\n   "Title": "product de teste",\r\n   "IsActive": true,\r\n   "TaxCode": "",\r\n   "MetaTagDescription": "tag test",\r\n   "SupplierId": 1,\r\n   "ShowWithoutStock": true,\r\n   "AdWordsRemarketingCode": null,\r\n   "LomadeeCampaignCode": null,\r\n   "Score": 1\r\n}\r\n```\r\n  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'AdWordsRemarketingCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'BrandId?': type('number.integer').describe(
                    'Brand ID associated with this product.',
                  ),
                  'CategoryId?': type('number.integer').describe(
                    'Category ID associated with this product.',
                  ),
                  'DepartmentId?': type('number.integer').describe(
                    "Department ID according to the product's category.",
                  ),
                  'Description?': type('string').describe('Product description.'),
                  'DescriptionShort?': type('string').describe(
                    'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
                  ),
                  'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Activate (`true`) or inactivate (`false`) product.',
                  ),
                  'IsVisible?': type('boolean').describe(
                    'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
                  ),
                  'KeyWords?': type('string').describe(
                    'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
                  ),
                  'LinkId?': type('string').describe(
                    "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
                  ),
                  'LomadeeCampaignCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'MetaTagDescription?': type('string').describe(
                    "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
                  ),
                  'Name?': type('string').describe("Product's name. Limited to 150 characters."),
                  'RefId?': type('string').describe('Product Reference Code.'),
                  'ReleaseDate?': type('string').describe(
                    'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
                  ),
                  'Score?': type('number.integer').describe(
                    'Value used to set the priority on the search result page.',
                  ),
                  'ShowWithoutStock?': type('boolean').describe(
                    'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
                  ),
                  'SupplierId?': 'number.integer | null',
                  'TaxCode?': type('string').describe(
                    'Product tax  code, used for tax calculation.',
                  ),
                  'Title?': type('string').describe(
                    "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Product with Category and Brand',
      tags: ['Product'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'BrandId?': type('number.integer').describe(
          'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
        ),
        'BrandName?': type('string').describe(
          'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
        ),
        'CategoryId?': type('number.integer').describe(
          'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
        ),
        'CategoryPath?': type('string').describe(
          'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'Id?': type('number.integer').describe(
          'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        Name: type('string').describe("Product's name. Limited to 150 characters."),
        'RefId?': type('string').describe('Product Reference Code.'),
        'ReleaseDate?': type('string').describe(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        'Score?': type('number.integer').describe(
          'Value used to set the priority on the search result page.',
        ),
        'ShowWithoutStock?': type('boolean').describe(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        'SupplierId?': 'number.integer | null',
        'TaxCode?': type('string').describe('Product tax code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a specific Product by its ID. This information is exactly what is needed to create a new Product. \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.",
      operationId: 'GetProductbyid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'AdWordsRemarketingCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'BrandId?': type('number.integer').describe(
                    'Brand ID associated with this product.',
                  ),
                  'CategoryId?': type('number.integer').describe(
                    'Category ID associated with this product.',
                  ),
                  'DepartmentId?': type('number.integer').describe(
                    "Department ID according to the product's category.",
                  ),
                  'Description?': type('string').describe('Product description.'),
                  'DescriptionShort?': type('string').describe(
                    'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
                  ),
                  'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Activate (`true`) or inactivate (`false`) product.',
                  ),
                  'IsVisible?': type('boolean').describe(
                    'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
                  ),
                  'KeyWords?': type('string').describe(
                    'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
                  ),
                  'LinkId?': type('string').describe(
                    "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
                  ),
                  'LomadeeCampaignCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'MetaTagDescription?': type('string').describe(
                    'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
                  ),
                  'Name?': type('string').describe("Product's name. Limited to 150 characters."),
                  'RefId?': type('string').describe('Product Reference Code.'),
                  'ReleaseDate?': type('string').describe(
                    'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
                  ),
                  'Score?': type('number.integer').describe(
                    'Value used to set the priority on the search result page.',
                  ),
                  'ShowWithoutStock?': type('boolean').describe(
                    'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
                  ),
                  'SupplierId?': 'number.integer | null',
                  'TaxCode?': type('string').describe(
                    'Product tax code, used for tax calculation.',
                  ),
                  'Title?': type('string').describe(
                    "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product by ID',
      tags: ['Product'],
    }),
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId',
    describeRoute({
      description: 'Updates an existing Product.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'AdWordsRemarketingCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'BrandId?': type('number.integer').describe(
                    'Brand ID associated with this product.',
                  ),
                  'CategoryId?': type('number.integer').describe(
                    'Category ID associated with this product.',
                  ),
                  'DepartmentId?': type('number.integer').describe(
                    "Department ID according to the product's category.",
                  ),
                  'Description?': type('string').describe('Product description.'),
                  'DescriptionShort?': type('string').describe(
                    'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
                  ),
                  'Id?': type('number.integer').describe('Product’s unique numerical identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Activate (`true`) or inactivate (`false`) product.',
                  ),
                  'IsVisible?': type('boolean').describe(
                    'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
                  ),
                  'KeyWords?': type('string').describe(
                    'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
                  ),
                  'LinkId?': type('string').describe(
                    "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
                  ),
                  'LomadeeCampaignCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'MetaTagDescription?': type('string').describe(
                    "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
                  ),
                  'Name?': type('string').describe("Product's name. Limited to 150 characters."),
                  'RefId?': type('string').describe('Product Reference Code.'),
                  'ReleaseDate?': type('string').describe(
                    'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
                  ),
                  'Score?': type('number.integer').describe(
                    'Value used to set the priority on the search result page.',
                  ),
                  'ShowWithoutStock?': type('boolean').describe(
                    'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
                  ),
                  'SupplierId?': 'number.integer | null',
                  'TaxCode?': type('string').describe(
                    'Product tax  code, used for tax calculation.',
                  ),
                  'Title?': type('string').describe(
                    "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Product',
      tags: ['Product'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'AdWordsRemarketingCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        BrandId: type('number.integer').describe('Brand ID associated with this product.'),
        CategoryId: type('number.integer').describe('Category ID associated with this product.'),
        'DepartmentId?': type('number.integer').describe(
          "Department ID according to the product's category.",
        ),
        'Description?': type('string').describe('Product description.'),
        'DescriptionShort?': type('string').describe(
          'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
        ),
        'IsActive?': type('boolean').describe('Activate (`true`) or inactivate (`false`) product.'),
        'IsVisible?': type('boolean').describe(
          'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
        ),
        'KeyWords?': type('string').describe(
          'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
        ),
        'LinkId?': type('string').describe(
          "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
        ),
        'LomadeeCampaignCode?': type('string').describe(
          'This is a legacy field. Do not take this information into consideration.',
        ),
        'MetaTagDescription?': type('string').describe(
          'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
        ),
        Name: type('string').describe("Product's name. Limited to 150 characters."),
        'RefId?': type('string').describe('Product Reference Code.'),
        'ReleaseDate?': type('string').describe(
          'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
        ),
        'Score?': type('number.integer').describe(
          'Value used to set the priority on the search result page.',
        ),
        'ShowWithoutStock?': type('boolean').describe(
          'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
        ),
        'SupplierId?': 'number.integer | null',
        'TaxCode?': type('string').describe('Product tax code, used for tax calculation.'),
        'Title?': type('string').describe(
          "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
    describeRoute({
      description:
        'Retrieves a list of Trade Policies associated to a Product based on the Product\'s ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 1\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 2\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 3\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 4\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'ProductId?': type('number.integer').describe(
                      'Product’s unique numerical identifier.',
                    ),
                    'StoreId?': type('number.integer').describe(
                      "Trade policy's unique numerical identifier.",
                    ),
                  }).describe('Object containing the Product ID and the Trade Policy ID.'),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Trade Policies by Product ID',
      tags: ['Trade Policy'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    describeRoute({
      description: 'Associates an existing Trade Policy with a Product.',
      responses: { '200': { description: 'OK' } },
      summary: 'Associate Product with Trade Policy',
      tags: ['Trade Policy'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tradepolicyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    describeRoute({
      description: 'Disassociates a Trade Policy of a Product.',
      responses: { '200': { description: 'OK' } },
      summary: 'Remove Product from Trade Policy',
      tags: ['Trade Policy'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tradepolicyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/similarcategory/',
    describeRoute({
      description:
        'Retrieves Similar Categories from a Product.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "ProductId": 1,\r\n        "CategoryId": 1\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "CategoryId": 20\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { CategoryId: 1, ProductId: 1 },
                { CategoryId: 20, ProductId: 1 },
              ],
              schema: resolver(
                type(
                  type({
                    'CategoryId?': type('number.integer').describe('Similar Category ID.'),
                    'ProductId?': type('number.integer').describe('Product ID.'),
                  }).describe('Object containing Product ID and Similar Category ID.'),
                )
                  .array()
                  .describe('Array of objects with similar category information.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Similar Categories',
      tags: ['Similar Category'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    describeRoute({
      description:
        'Adds a Similar Category to a Product.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "ProductId": 1,\r\n    "StoreId": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { ProductId: 1, StoreId: 1 },
              schema: resolver(
                type({
                  'ProductId?': type('number.integer').describe('Product ID.'),
                  'StoreId?': type('number.integer').describe('Trade Policy ID.'),
                }).describe('Object containing information related to the similar category.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Add Similar Category',
      tags: ['Similar Category'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    describeRoute({
      description: 'Deletes a Similar Category from a Product.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Similar Category',
      tags: ['Similar Category'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/product/:productId/specification',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves information of all specifications of a product by the product\'s ID.\r\n\r\n ### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 227,\r\n        "ProductId": 1,\r\n        "FieldId": 33,\r\n        "FieldValueId": 135,\r\n        "Text": "ValueA"\r\n    },\r\n    {\r\n        "Id": 228,\r\n        "ProductId": 1,\r\n        "FieldId": 34,\r\n        "FieldValueId": 1,\r\n        "Text": "Giant"\r\n    }\r\n]\r\n```',
      operationId: 'GetProductSpecificationbyProductID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'FieldId?': type('number.integer').describe('Specification ID.'),
                    'FieldValueId?': type('number.integer').describe(
                      'Current specification value ID.',
                    ),
                    'Id?': type('number.integer').describe(
                      'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
                    ),
                    'ProductId?': type('number.integer').describe('Product ID.'),
                    'Text?': type('string').describe('Current specification value text.'),
                  }).describe('Object with the product specification information.'),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product Specification and its information by Product ID',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/product/:productId/specification',
    describeRoute({
      description:
        'Associates a previously defined Specification to a Product.\r\n\r\n### Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 19,\r\n    "FieldValueId": 1,\r\n    "Text": "test"\r\n}\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 41,\r\n    "FieldId": 19,\r\n    "FieldValueId": 1,\r\n    "Text": "test"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe('Specification ID.'),
                  'FieldValueId?': type('number.integer').describe(
                    'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
                  ),
                  'Id?': type('number.integer').describe(
                    'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
                  ),
                  'ProductId?': type('number.integer').describe('Product ID.'),
                  'Text?': type('string').describe(
                    'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate Product Specification',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
        ),
        'Text?': type('string').describe(
          'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
    describeRoute({
      description: 'Deletes all Product Specifications given a specific Product ID.',
      operationId: 'DeleteAllProductSpecifications',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete all Product Specifications by Product ID',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
    describeRoute({
      description:
        'Deletes a specific Product Specification given a Product ID and a Specification ID.',
      operationId: 'DeleteaProductSpecification',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete a specific Product Specification',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/product/:productId/specificationvalue',
    describeRoute({
      description:
        'Associates a specification to a product using specification name and group name. Automatically creates the informed group, specification and values if they had not been created before.\r\n\r\n ## Request body example\r\n\r\n```json\r\n{\r\n    "FieldName": "Material",\r\n    "GroupName": "Additional Information",\r\n    "RootLevelSpecification": false,\r\n    "FieldValues": [\r\n        "Cotton",\r\n       "Polyester"\r\n        ]\r\n}\r\n```\r\n \r\n \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 53,\r\n        "ProductId": 3,\r\n        "FieldId": 21,\r\n        "FieldValueId": 60,\r\n        "Text": "Cotton"\r\n    },\r\n    {\r\n        "Id": 54,\r\n        "ProductId": 3,\r\n        "FieldId": 21,\r\n        "FieldValueId": 61,\r\n        "Text": "Polyester"\r\n    }\r\n]\r\n```\r\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'FieldId?': type('number.integer').describe('Specification ID.'),
                    'FieldValueId?': type('number.integer').describe(
                      'Current specification value ID.',
                    ),
                    'Id?': type('number.integer').describe(
                      'ID of the association of the Product and the specification.',
                    ),
                    'ProductId?': type('number.integer').describe('Product ID.'),
                    'Text?': type('string').describe('Current specification value text.'),
                  }).describe('Object with information of the specification.'),
                )
                  .array()
                  .describe('Array with information of all product specifications.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate product specification using specification name and group name',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe('Array of specification values.'),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuattachment',
    describeRoute({
      description:
        'Associates an existing SKU to an existing Attachment. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "AttachmentId": 1,\r\n    "SkuId": 7\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 31,\r\n    "AttachmentId": 1,\r\n    "SkuId": 7\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { AttachmentId: 1, Id: 31, SkuId: 7 },
              schema: resolver(
                type({
                  'AttachmentId?': type('number.integer').describe('Attachment ID.'),
                  'Id?': type('number.integer').describe(
                    "Identifier of the SKU's association to the attachment.",
                  ),
                  'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
                }).describe(
                  'Object containing information about the association between the SKU and the attachment.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate SKU Attachment',
      tags: ['SKU Attachment'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuId: type('number.integer').describe('Unique identifier of an SKU.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    describeRoute({
      description: 'Dissociates attachments and SKUs based on an SKU ID or an attachment ID.',
      responses: { '200': { description: 'OK' } },
      summary: 'Dissociate attachments and SKUs',
      tags: ['SKU Attachment'],
    }),
    validator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'attachmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    describeRoute({
      description: 'Deletes the association of an SKU to an Attachment.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Attachment by Attachment Association ID',
      tags: ['SKU Attachment'],
    }),
    validator(
      'param',
      type({
        skuAttachmentAssociationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skucomplement',
    describeRoute({
      description:
        'Creates a new SKU Complement on a Parent SKU. \r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```\r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 62,\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```',
      operationId: 'CreateSKUComplement',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }],
              schema: resolver(SkuComplementSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create SKU Complement',
      tags: ['SKU Complement'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        ComplementTypeId: type('number.integer').describe(
          'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
        ),
        ParentSkuId: type('number.integer').describe(
          'ID of the Parent SKU, where the Complement is inserted.',
        ),
        SkuId: type('number.integer').describe(
          'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    describeRoute({
      description:
        'Retrieves an existing SKU Complement by its SKU Complement ID. \r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 62,\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```',
      operationId: 'GetSKUComplementbySKUComplementID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }],
              schema: resolver(SkuComplementSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Complement by SKU Complement ID',
      tags: ['SKU Complement'],
    }),
    validator(
      'param',
      type({
        skuComplementId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    describeRoute({
      description: 'Deletes a previously existing SKU Complement by SKU Complement ID.',
      operationId: 'DeleteSKUComplementbySKUComplementID',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Complement by SKU Complement ID',
      tags: ['SKU Complement'],
    }),
    validator(
      'param',
      type({
        skuComplementId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservice',
    describeRoute({
      description: 'Associates an SKU Service to an SKU.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Associate SKU Service',
      tags: ['SKU Service'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
        Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
        SkuId: type('number.integer').describe('SKU ID.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
        Text: type('string').describe(
          'Internal description of the SKU Service. Maximum of 100 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    describeRoute({
      description:
        'Retrieves an SKU Service. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "SkuServiceTypeId": 1,\r\n    "SkuServiceValueId": 1,\r\n    "SkuId": 1,\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get SKU Service',
      tags: ['SKU Service'],
    }),
    validator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    describeRoute({
      description:
        'Updates an SKU Service. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "SkuServiceTypeId": 1,\r\n    "SkuServiceValueId": 1,\r\n    "SkuId": 1,\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update SKU Service',
      tags: ['SKU Service'],
    }),
    validator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        IsActive: type('boolean').describe('Defines if the SKU Service is active or not.'),
        Name: type('string').describe('SKU Service Name. Maximum of 50 characters.'),
        SkuId: type('number.integer').describe('SKU ID.'),
        SkuServiceTypeId: type('number.integer').describe('SKU Service Type ID.'),
        SkuServiceValueId: type('number.integer').describe('SKU Service Value ID.'),
        Text: type('string').describe(
          'Internal description for the SKU Service. Maximum of 100 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    describeRoute({
      description: 'Dissociates an SKU Service from an SKU.',
      responses: { '200': { description: 'OK' } },
      summary: 'Dissociate SKU Service',
      tags: ['SKU Service'],
    }),
    validator(
      'param',
      type({
        skuServiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetype',
    describeRoute({
      description:
        'Creates a new SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Test API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Teste API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceTypeResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create SKU Service Type',
      tags: ['SKU Service Type'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    describeRoute({
      description:
        'Retrieves information about an existing SKU Service Type. \r\n## Response body example:\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Test API SKU Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceTypeResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get SKU Service Type',
      tags: ['SKU Service Type'],
    }),
    validator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    describeRoute({
      description:
        'Updates an existing SKU Service Type.  \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Test API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Teste API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceTypeResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update SKU Service Type',
      tags: ['SKU Service Type'],
    }),
    validator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUServiceTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    describeRoute({
      description: 'Deletes an existing SKU Service Type.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Service Type',
      tags: ['SKU Service Type'],
    }),
    validator(
      'param',
      type({
        skuServiceTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicetypeattachment',
    describeRoute({
      description:
        'Associates an Attachment for an existing SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "AttachmentId": 1,\r\n    "SkuServiceTypeId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "AttachmentId": 1,\r\n    "SkuServiceTypeId": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'AttachmentId?': type('number.integer').describe('Attachment ID.'),
                  'Id?': type('number.integer').describe(
                    'SKU Service Type Attachment association ID.',
                  ),
                  'SkuServiceTypeId?': type('number.integer').describe('SKU Service Type ID.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate SKU Service Attachment',
      tags: ['SKU Service Attachment'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        AttachmentId: type('number.integer').describe('Attachment ID.'),
        SkuServiceTypeId: type('number.integer').describe(
          'An explanation about the purpose of this instance.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    describeRoute({
      description:
        'Dissociates an Attachment by its Attachment ID or SKU Service Type ID from an SKU Service Type.',
      responses: { '200': { description: 'OK' } },
      summary: 'Dissociate Attachment by Attachment ID or SKU Service Type ID',
      tags: ['SKU Service Attachment'],
    }),
    validator(
      'query',
      type({
        'attachmentId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skuServiceTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    describeRoute({
      description: 'Dissociates an Attachment from an SKU Service Type',
      responses: { '200': { description: 'OK' } },
      summary: 'Dissociate Attachment from SKU Service Type',
      tags: ['SKU Service Attachment'],
    }),
    validator(
      'param',
      type({
        skuServiceTypeAttachmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/skuservicevalue',
    describeRoute({
      description:
        'Creates an SKU Service Value for an existing SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceValueResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create SKU Service Value',
      tags: ['SKU Service Value'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    describeRoute({
      description:
        'Retrieves an existing SKU Service Value. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceValueResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get SKU Service Value',
      tags: ['SKU Service Value'],
    }),
    validator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    describeRoute({
      description:
        'Updates an existing SKU Service Value. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUServiceValueResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update SKU Service Value',
      tags: ['SKU Service Value'],
    }),
    validator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUServiceValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    describeRoute({
      description: 'Deletes an existing SKU Service Value.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Service Value',
      tags: ['SKU Service Value'],
    }),
    validator(
      'param',
      type({
        skuServiceValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specification',
    describeRoute({
      description:
        'Creates a new Product or SKU Specification. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CategoryId: 4,
                DefaultValue: 'Cotton',
                Description: 'Composition of the product.',
                FieldGroupId: 20,
                FieldTypeId: 1,
                Id: 88,
                IsActive: true,
                IsFilter: true,
                IsOnProductDetails: false,
                IsRequired: true,
                IsSideMenuLinkActive: true,
                IsStockKeepingUnit: false,
                IsTopMenuLinkActive: false,
                IsWizard: false,
                Name: 'Material',
                Position: 1,
              },
              schema: resolver(
                type({
                  'CategoryId?': type('number.integer').describe(
                    'Category ID associated with this specification.',
                  ),
                  'DefaultValue?': type('string').describe('Specification default value.'),
                  'Description?': 'string | null',
                  'FieldGroupId?': type('number.integer').describe(
                    'ID of the group of specifications that contains the new specification.',
                  ),
                  'FieldTypeId?': type('number.integer').describe(
                    'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
                  ),
                  'Id?': type('number.integer').describe('Specification ID.'),
                  'IsActive?': type('boolean').describe(
                    'Enable (`true`) or disable (`false`) specification.',
                  ),
                  'IsFilter?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
                  ),
                  'IsOnProductDetails?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
                  ),
                  'IsRequired?': type('boolean').describe(
                    'Makes the specification mandatory (`true`) or optional (`false`).',
                  ),
                  'IsSideMenuLinkActive?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
                  ),
                  'IsStockKeepingUnit?': type('boolean').describe(
                    'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
                  ),
                  'IsTopMenuLinkActive?': type('boolean').describe(
                    "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
                  ),
                  'IsWizard?': 'boolean | null',
                  'Name?': type('string').describe('Specification name.'),
                  'Position?': type('number.integer').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Specification',
      tags: ['Specification'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'CategoryId?': type('number.integer').describe(
          'Category ID associated with this specification.',
        ),
        'DefaultValue?': type('string').describe('Specification default value.'),
        'Description?': 'string | null',
        FieldGroupId: type('number.integer').describe(
          'ID of the group of specifications that contains the new specification.',
        ),
        FieldTypeId: type('number.integer').describe(
          'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification.',
        ),
        'IsFilter?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
        ),
        'IsOnProductDetails?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
        ),
        'IsRequired?': type('boolean').describe(
          'Makes the specification mandatory (`true`) or optional (`false`).',
        ),
        'IsSideMenuLinkActive?': type('boolean').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
        ),
        'IsStockKeepingUnit?': type('boolean').describe(
          'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
        ),
        'IsTopMenuLinkActive?': type('boolean').describe(
          "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
        ),
        'IsWizard?': 'boolean | null',
        Name: type('string').describe('Specification name.'),
        'Position?': type('number.integer').describe(
          'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    describeRoute({
      description:
        'Gets general information about unmapped Specifications of a Seller\'s SKU in a Marketplace by SKU ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n{\r\n    "Id": 1010,\r\n    "SkuId": 310119072,\r\n    "SpecificationName": "size",\r\n    "SpecificationValue": "Small"\r\n}\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'Id?': type('number.integer').describe(
                      'Non Structured Specification’s unique numerical identifier.',
                    ),
                    'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
                    'SpecificationName?': type('string').describe(
                      'Name of the Non Structured Specification.',
                    ),
                    'SpecificationValue?': type('string').describe(
                      'Value of the Non Structured Specification.',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Non Structured Specification by SKU ID',
      tags: ['Non Structured Specification'],
    }),
    validator(
      'query',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured',
    describeRoute({
      description: "Deletes unmapped Specifications of a Seller'S SKU in a Marketplace by SKU ID.",
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Non Structured Specification by SKU ID',
      tags: ['Non Structured Specification'],
    }),
    validator(
      'query',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    describeRoute({
      description:
        'Retrieves general information about unmapped Specifications of a Seller\'s SKU in a Marketplace. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1010,\r\n    "SkuId": 310119072,\r\n    "SpecificationName": "size",\r\n    "SpecificationValue": "Small"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'Id?': type('number.integer').describe(
                      'Non Structured Specification’s unique numerical identifier.',
                    ),
                    'SkuId?': type('number.integer').describe("SKU's unique numerical identifier."),
                    'SpecificationName?': type('string').describe(
                      'Name of the Non Structured Specification.',
                    ),
                    'SpecificationValue?': type('string').describe(
                      'Value of the Non Structured Specification.',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Non Structured Specification by ID',
      tags: ['Non Structured Specification'],
    }),
    validator(
      'param',
      type({
        Id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    describeRoute({
      description:
        "Deletes unmapped Specifications of a Seller'S SKU in a Marketplace by its unique ID.",
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Non Structured Specification',
      tags: ['Non Structured Specification'],
    }),
    validator(
      'param',
      type({
        Id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specification/:specificationId',
    describeRoute({
      description:
        'Retrieves information of a Product or SKU Specification. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CategoryId: 10,
                DefaultValue: null,
                Description: 'Peso',
                FieldGroupId: 11,
                FieldTypeId: 6,
                Id: 32,
                IsActive: true,
                IsFilter: false,
                IsOnProductDetails: false,
                IsRequired: true,
                IsSideMenuLinkActive: false,
                IsStockKeepingUnit: true,
                IsTopMenuLinkActive: false,
                IsWizard: false,
                Name: 'Peso',
                Position: 1,
              },
              schema: resolver(
                type({
                  CategoryId: type('number.integer').describe('Specification Category ID.'),
                  DefaultValue: type('string | null').describe('Specification Default Value.'),
                  Description: type('string').describe('Specification Description.'),
                  FieldGroupId: type('number.integer').describe(
                    'Numerical ID of the Group of Specifications that contains the new Specification.',
                  ),
                  FieldTypeId: type('number.integer').describe(
                    'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
                  ),
                  Id: type('number.integer').describe('Created Specification’s ID.'),
                  IsActive: type('boolean').describe(
                    'Defines if the Specification is active or not.',
                  ),
                  IsFilter: type('boolean').describe(
                    'Defines if the Specification can be used as a Filter.',
                  ),
                  IsOnProductDetails: type('boolean').describe(
                    'Defines if the Specification will be shown on the Product screen in the specification area.',
                  ),
                  IsRequired: type('boolean').describe(
                    'Defines if the Specification is required or not.',
                  ),
                  IsSideMenuLinkActive: type('boolean').describe(
                    'Defines if the Specification is shown in the side menu.',
                  ),
                  IsStockKeepingUnit: type('boolean').describe(
                    'Defines if the Specification is applied to a specific SKU.',
                  ),
                  IsTopMenuLinkActive: type('boolean').describe(
                    'Defines if the Specification is shown in the main menu of the site.',
                  ),
                  IsWizard: type('boolean').describe('Deprecated'),
                  Name: type('string').describe('Specification Name.'),
                  Position: type('number.integer').describe(
                    "The current Specification's position in comparison to the other Specifications.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification',
      tags: ['Specification'],
    }),
    validator(
      'param',
      type({
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specification/:specificationId',
    describeRoute({
      description:
        'Updates a Product or SKU Specification. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Leather"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Leather"\r\n}\r\n```\r\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CategoryId: 4,
                DefaultValue: 'Leather',
                Description: 'Composition of the product.',
                FieldGroupId: 20,
                FieldTypeId: 1,
                Id: 88,
                IsActive: true,
                IsFilter: true,
                IsOnProductDetails: false,
                IsRequired: true,
                IsSideMenuLinkActive: true,
                IsStockKeepingUnit: false,
                IsTopMenuLinkActive: false,
                IsWizard: false,
                Name: 'Material',
                Position: 1,
              },
              schema: resolver(
                type({
                  'CategoryId?': type('number.integer').describe(
                    'Category ID associated with this specification.',
                  ),
                  'DefaultValue?': type('string').describe('Specification default value.'),
                  'Description?': 'string | null',
                  'FieldGroupId?': type('number.integer').describe(
                    'ID of the group of specifications that contains the new specification.',
                  ),
                  'FieldTypeId?': type('number.integer').describe(
                    'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
                  ),
                  'Id?': type('number.integer').describe('Specification ID.'),
                  'IsActive?': type('boolean').describe(
                    'Enable (`true`) or disable (`false`) specification.',
                  ),
                  'IsFilter?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
                  ),
                  'IsOnProductDetails?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
                  ),
                  'IsRequired?': type('boolean').describe(
                    'Makes the specification mandatory (`true`) or optional (`false`).',
                  ),
                  'IsSideMenuLinkActive?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
                  ),
                  'IsStockKeepingUnit?': type('boolean').describe(
                    'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
                  ),
                  'IsTopMenuLinkActive?': type('boolean').describe(
                    "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
                  ),
                  'IsWizard?': 'boolean | null',
                  'Name?': type('string').describe('Specification name.'),
                  'Position?': type('number.integer').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Specification',
      tags: ['Specification'],
    }),
    validator(
      'param',
      type({
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        CategoryId: type('number.integer').describe('Specification Category ID.'),
        DefaultValue: type('string').describe('Specification Default Value.'),
        Description: type('string').describe('Specification Description.'),
        FieldGroupId: type('number.integer').describe(
          'Numerical ID of the Group of Specifications that contains the new Specification.',
        ),
        FieldTypeId: type('number.integer').describe(
          'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
        ),
        IsActive: type('boolean').describe('Defines if the Specification is active or not.'),
        IsFilter: type('boolean').describe('Defines if the Specification can be used as a Filter.'),
        IsOnProductDetails: type('boolean').describe(
          'Defines if the Specification will be  shown on the Product screen in the specification area.',
        ),
        IsRequired: type('boolean').describe('Defines if the Specification is required or not.'),
        IsSideMenuLinkActive: type('boolean').describe(
          'Defines if the Specification is shown in the side menu.',
        ),
        IsStockKeepingUnit: type('boolean').describe(
          'Defines if the Specification is applied to a specific SKU.',
        ),
        IsTopMenuLinkActive: type('boolean').describe(
          'Defines if the Specification is shown in the main menu of the site.',
        ),
        IsWizard: type('boolean').describe('Deprecated'),
        Name: type('string').describe('Specification Name.'),
        Position: type('number.integer').describe(
          "The current Specification's position in comparison to the other Specifications.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
    describeRoute({
      deprecated: false,
      description:
        'Create a specification group. \r\n>⚠️ It is also possible to create a Specification Group by using an alternative legacy route: `/api/catalog_system/pvt/specification/group`. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1,\r\n    "Name": "Sizes"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 6,\r\n  "CategoryId": 1,\r\n  "Name": "Sizes",\r\n  "Position": 3\r\n}\r\n```',
      operationId: 'SpecificationGroupInsert2',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { CategoryId: 1, Id: 10, Name: 'Sizes', Position: 3 },
              schema: resolver(
                type({
                  'CategoryId?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Category ID.'),
                  'Id?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Group ID.'),
                  'Name?': type('string').describe('Specification Group Name.'),
                  'Position?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Specification Group',
      tags: ['Specification Group'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SpecificationGroupInsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    describeRoute({
      description:
        'Update a specification group. \r\n>⚠️ It is also possible to update a Specification Group by using an alternative legacy route: `/api/catalog_system/pvt/specification/group`.\r\n\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1,\r\n    "Id": 17,\r\n    "Name": "NewGroupName",\r\n    "Position": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'CategoryId?': type('number.integer').describe(
                    'Category ID where the Specification Group is contained.',
                  ),
                  'Id?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Group ID.'),
                  'Name?': type('string').describe('Specification Group Name.'),
                  'Position?': type('number.integer').describe('Specification Group Position.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Specification Group',
      tags: ['Specification Group'],
    }),
    validator(
      'param',
      type({
        groupId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        CategoryId: type('number.integer').describe(
          'Category ID where the Specification Group is contained.',
        ),
        Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Specification Group ID.',
        ),
        Name: type('string').describe('Specification Group Name.'),
        Position: type('number.integer').describe('Specification Group Position.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
    describeRoute({
      description:
        'Creates a new Specification Value for a Category. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 193,\r\n    "Name": "Metal",\r\n    "IsActive": true,\r\n    "Position": 1\r\n  }\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "FieldValueId": 360,\r\n  "FieldId": 193,\r\n  "Name": "Metal",\r\n  "Text": null,\r\n  "IsActive": true,\r\n  "Position": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                FieldId: 193,
                FieldValueId: 360,
                IsActive: true,
                Name: 'Metal',
                Position: 1,
                Text: null,
              },
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe(
                    'Specification ID associated with this specification value.',
                  ),
                  'FieldValueId?': type('number.integer').describe('Specification value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Enable (`true`) or disable (`false`) specification value.',
                  ),
                  'Name?': type('string').describe('Specification Value name.'),
                  'Position?': type('number.integer').describe(
                    'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
                  ),
                  'Text?': type('string | null').describe('Specification Value Text.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Specification Value',
      tags: ['Specification Value'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        Name: type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    describeRoute({
      description:
        'Retrieves general information about a Specification Value. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                FieldId: 34,
                FieldValueId: 143,
                IsActive: true,
                Name: 'Cotton',
                Position: 100,
                Text: 'Cotton fibers',
              },
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe('Specification Field ID.'),
                  'FieldValueId?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
                  ),
                  'Name?': type('string').describe('Specification Field Value Name.'),
                  'Position?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value Position.'),
                  'Text?': type('string').describe('Specification Field Value Description.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification Value',
      tags: ['Specification Value'],
    }),
    validator(
      'param',
      type({
        specificationValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    describeRoute({
      description:
        'Updates a new Specification Value for a Category. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 193,\r\n    "Name": "Metal",\r\n    "Text": null,\r\n    "IsActive": true,\r\n    "Position": 1\r\n  }\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "FieldValueId": 360,\r\n  "FieldId": 193,\r\n  "Name": "Metal",\r\n  "Text": null,\r\n  "IsActive": true,\r\n  "Position": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                FieldId: 193,
                FieldValueId: 360,
                IsActive: true,
                Name: 'Metal',
                Position: 1,
                Text: null,
              },
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe(
                    'Specification ID associated with this specification value.',
                  ),
                  'FieldValueId?': type('number.integer').describe('Specification value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Enable (`true`) or disable (`false`) specification value.',
                  ),
                  'Name?': type('string').describe('Specification Value name.'),
                  'Position?': type('number.integer').describe(
                    'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
                  ),
                  'Text?': type('string | null').describe('Specification Value Text.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Specification Value',
      tags: ['Specification Value'],
    }),
    validator(
      'param',
      type({
        specificationValueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification ID associated with this specification value.',
        ),
        'IsActive?': type('boolean').describe(
          'Enable (`true`) or disable (`false`) specification value.',
        ),
        Name: type('string').describe('Specification Value name.'),
        'Position?': type('number.integer').describe(
          'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
        ),
        'Text?': type('string | null').describe('Specification Value Text.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    describeRoute({
      description:
        'Retrieves information about a specific SKU by its `RefId`. \r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "Name": "Royal Canin Feline Urinary 500g",\r\n    "RefId": "0001",\r\n    "PackagedHeight": 6.0000,\r\n    "PackagedLength": 24.0000,\r\n    "PackagedWidth": 14.0000,\r\n    "PackagedWeightKg": 550.0000,\r\n    "Height": null,\r\n    "Length": null,\r\n    "Width": null,\r\n    "WeightKg": null,\r\n    "CubicWeight": 1.0000,\r\n    "IsKit": false,\r\n    "CreationDate": "2020-03-12T15:42:00",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 1.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": null\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CommercialConditionId: 1,
                CreationDate: '2020-03-12T15:42:00',
                CubicWeight: 1,
                EstimatedDateArrival: null,
                Height: 0,
                Id: 1,
                IsActive: true,
                IsKit: false,
                KitItensSellApart: false,
                Length: 0,
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: null,
                Name: 'Royal Canin Feline Urinary 500g',
                PackagedHeight: 6,
                PackagedLength: 24,
                PackagedWeightKg: 550,
                PackagedWidth: 14,
                ProductId: 1,
                RefId: '0001',
                RewardValue: 0,
                UnitMultiplier: 1,
                Videos: null,
                WeightKg: 0,
                Width: 0,
              },
              schema: resolver(
                type({
                  'ActivateIfPossible?': type('boolean').describe(
                    'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
                  ),
                  'CommercialConditionId?': type('number.integer').describe(
                    'Commercial Condition ID.',
                  ),
                  'CreationDate?': type('string').describe('SKU Creation Date.'),
                  'CubicWeight?': type('number').describe(
                    '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
                  ),
                  'EstimatedDateArrival?': type('string | null').describe(
                    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
                  ),
                  'Height?': type('number').describe('SKU Height.'),
                  'Id?': type('number.integer').describe('SKU ID.'),
                  'IsActive?': type('boolean').describe(
                    'Defines if the SKU is active (`true`) or not (`false`).',
                  ),
                  'IsKit?': type('boolean').describe(
                    'Shows if the SKU is a Kit (`true`) or not (`false`).',
                  ),
                  'KitItensSellApart?': type('boolean').describe(
                    'Defines if Kit components can be sold apart.',
                  ),
                  'Length?': type('number').describe('SKU Length.'),
                  'ManufacturerCode?': type('string').describe('Manufacturer Code.'),
                  'MeasurementUnit?': type('string').describe('Measurement Unit.'),
                  'ModalType?': type('string | null').describe(
                    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
                  ),
                  'Name?': type('string').describe('SKU Name.'),
                  'PackagedHeight?': type('number').describe('Packaged Height.'),
                  'PackagedLength?': type('number').describe('Packaged Length.'),
                  'PackagedWeightKg?': type('number').describe(
                    'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'PackagedWidth?': type('number').describe('Packaged Width.'),
                  'ProductId?': type('number.integer').describe('Product ID.'),
                  'RefId?': type('string').describe('SKU RefId.'),
                  'RewardValue?': type('number').describe(
                    'Defines the value of the reward for clients who purchase the SKU.',
                  ),
                  'UnitMultiplier?': type('number').describe(
                    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
                  ),
                  'Videos?': type('string | null').describe('Video URLs.'),
                  'WeightKg?': type('number').describe(
                    'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'Width?': type('number').describe('SKU Width.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU by RefId',
      tags: ['SKU'],
    }),
    validator('query', type({ refId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit',
    describeRoute({
      description:
        '\r\n\r\nCreates a new SKU.\r\n\r\nIf there is a need to create a new SKU with a specific custom ID, specify the `Id` (integer) in the request. Otherwise, VTEX will generate the ID automatically.\r\n\r\n### Request body example (custom ID)\r\n\r\n```json\r\n{\r\n   "Id": 1, \r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n``` \r\n\r\n### Request body example (automatically generated ID)\r\n\r\n```json\r\n{\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n``` \r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n   "Id":1,\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActivateIfPossible: false,
                CommercialConditionId: 1,
                CreationDate: '2020-01-25T15:51:29.2614605',
                CubicWeight: 0.1667,
                Ean: '8949461894984',
                EstimatedDateArrival: null,
                Height: 1,
                Id: 70,
                IsActive: false,
                IsKit: false,
                KitItensSellApart: false,
                Length: 1,
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: null,
                Name: 'Size 10',
                PackagedHeight: 10,
                PackagedLength: 10,
                PackagedWeightKg: 10,
                PackagedWidth: 10,
                ProductId: 42,
                RefId: 'B096QW8Y8Z',
                RewardValue: 0,
                UnitMultiplier: 2,
                Videos: ['https://www.youtube.com/'],
                WeightKg: 1,
                Width: 1,
              },
              schema: resolver(
                type({
                  'ActivateIfPossible?': type('boolean').describe(
                    'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
                  ),
                  'CommercialConditionId?': type('number.integer').describe(
                    'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
                  ),
                  'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
                  'CubicWeight?': type('number').describe(
                    '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
                  ),
                  'Ean?': type('string').describe(
                    'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
                  ),
                  'EstimatedDateArrival?': type('string | null').describe(
                    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
                  ),
                  'Height?': type('number').describe('SKU real height.'),
                  'Id?': type('number.integer').describe('SKU unique identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Shows if the SKU is active (`true`) or not (`false`).',
                  ),
                  'IsKit?': type('boolean').describe(
                    'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
                  ),
                  'KitItensSellApart?': type('boolean').describe(
                    'Defines if Kit components can be sold apart.',
                  ),
                  'Length?': type('number').describe('SKU real length.'),
                  'ManufacturerCode?': type('string').describe(
                    'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
                  ),
                  'MeasurementUnit?': type('string').describe(
                    "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
                  ),
                  'ModalType?': type('string | null').describe(
                    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
                  ),
                  'Name?': type('string').describe(
                    'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
                  ),
                  'PackagedHeight?': type('number').describe(
                    'Height used for shipping calculation.',
                  ),
                  'PackagedLength?': type('number').describe(
                    'Length used for shipping calculation.',
                  ),
                  'PackagedWeightKg?': type('number.integer').describe(
                    'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
                  'ProductId?': type('number.integer').describe(
                    'ID of the Product associated with this SKU.',
                  ),
                  'RefId?': type('string').describe(
                    'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
                  ),
                  'RewardValue?': type('number').describe(
                    'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
                  ),
                  'UnitMultiplier?': type('number').describe(
                    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
                  ),
                  'Videos?': type(type('string').describe('Video URL.'))
                    .array()
                    .describe('Videos URLs.'),
                  'WeightKg?': type('number').describe(
                    'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'Width?': type('number').describe('SKU real width.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create SKU',
      tags: ['SKU'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'ActivateIfPossible?': type('boolean').describe(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        'CommercialConditionId?': type('number.integer').describe(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
        'CubicWeight?': type('number').describe(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        'Ean?': type('string').describe(
          'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
        ),
        'EstimatedDateArrival?': type('string | null').describe(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'Id?': type('number.integer').describe(
          'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
        ),
        'IsActive?': type('boolean').describe(
          'Shows if the SKU is active (`true`) or not (`false`).',
        ),
        'IsKit?': type('boolean').describe(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        'KitItensSellApart?': type('boolean').describe(
          'Defines if Kit components can be sold apart.',
        ),
        'Length?': type('number').describe('SKU real length.'),
        'ManufacturerCode?': type('string').describe(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        'MeasurementUnit?': type('string').describe(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        'ModalType?': type('string | null').describe(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        Name: type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        PackagedHeight: type('number').describe('Height used for shipping calculation.'),
        PackagedLength: type('number').describe('Length used for shipping calculation.'),
        PackagedWeightKg: type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        PackagedWidth: type('number').describe('Width used for shipping calculation.'),
        ProductId: type('number.integer').describe('ID of the Product associated with this SKU.'),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('URL')).array().describe('Videos URLs'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    describeRoute({
      description:
        'Copy all existing files from an SKU to another SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1964,\r\n        "ArchiveId": 155404,\r\n        "SkuId": 1,\r\n        "IsMain": true,\r\n        "Label": ""\r\n    },\r\n    {\r\n        "Id": 1965,\r\n        "ArchiveId": 155429,\r\n        "SkuId": 1,\r\n        "IsMain": false,\r\n        "Label": ""\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'ArchiveId?': type('number.integer').describe(
                      'Unique identifier of the image file.',
                    ),
                    'Id?': type('number.integer').describe(
                      'Unique identifier of the association of the Image to the SKU.',
                    ),
                    'IsMain?': type('boolean').describe(
                      'Defines if the Image is the Main Image of the SKU.',
                    ),
                    'Label?': type('string | null').describe('Image label.'),
                    'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
                  }).describe("Object containing each SKU File's information."),
                )
                  .array()
                  .describe(
                    "Array with objects containing information about each of the target SKU's Files.",
                  ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Copy Files from an SKU to another SKU',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuIdfrom: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuIdto: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    describeRoute({
      description: 'Disassociates an SKU File from an SKU.',
      responses: { '200': { description: 'OK' } },
      summary: 'Disassociate SKU File',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a specific SKU by its ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "ActivateIfPossible": true,\r\n    "Name": "Ração Royal Canin Feline Urinary 500g",\r\n    "RefId": "0001",\r\n    "PackagedHeight": 6.5000,\r\n    "PackagedLength": 24.0000,\r\n    "PackagedWidth": 14.0000,\r\n    "PackagedWeightKg": 550.0000,\r\n    "Height": 2.2000,\r\n    "Length": 4.4000,\r\n    "Width": 3.3000,\r\n    "WeightKg": 1.1000,\r\n    "CubicWeight": 0.4550,\r\n    "IsKit": false,\r\n    "CreationDate": "2021-06-08T15:25:00",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 300.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": [\r\n        "www.google.com"\r\n    ]\r\n}\r\n```  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.',
      operationId: 'Sku',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActivateIfPossible: false,
                CommercialConditionId: 1,
                CreationDate: '2020-01-25T15:51:29.2614605',
                CubicWeight: 0.1667,
                EstimatedDateArrival: null,
                Height: 1,
                Id: 70,
                IsActive: false,
                IsKit: false,
                KitItensSellApart: false,
                Length: 1,
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: null,
                Name: 'Size 10',
                PackagedHeight: 10,
                PackagedLength: 10,
                PackagedWeightKg: 10,
                PackagedWidth: 10,
                ProductId: 42,
                RefId: 'B096QW8Y8Z',
                RewardValue: 0,
                UnitMultiplier: 2,
                Videos: ['https://www.youtube.com/'],
                WeightKg: 1,
                Width: 1,
              },
              schema: resolver(
                type({
                  'ActivateIfPossible?': type('boolean').describe(
                    'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
                  ),
                  'CommercialConditionId?': type('number.integer').describe(
                    'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
                  ),
                  'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
                  'CubicWeight?': type('number').describe(
                    '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
                  ),
                  'EstimatedDateArrival?': type('string | null').describe(
                    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
                  ),
                  'Height?': type('number').describe('SKU real height.'),
                  'Id?': type('number.integer').describe('SKU unique identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Shows if the SKU is active (`true`) or not (`false`).',
                  ),
                  'IsKit?': type('boolean').describe(
                    'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
                  ),
                  'KitItensSellApart?': type('boolean').describe(
                    'Defines if Kit components can be sold apart.',
                  ),
                  'Length?': type('number').describe('SKU real length.'),
                  'ManufacturerCode?': type('string').describe(
                    'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
                  ),
                  'MeasurementUnit?': type('string').describe(
                    "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
                  ),
                  'ModalType?': type('string | null').describe(
                    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
                  ),
                  'Name?': type('string').describe(
                    'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
                  ),
                  'PackagedHeight?': type('number').describe(
                    'Height used for shipping calculation.',
                  ),
                  'PackagedLength?': type('number').describe(
                    'Length used for shipping calculation.',
                  ),
                  'PackagedWeightKg?': type('number.integer').describe(
                    'Weight used for shipping calculation.',
                  ),
                  'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
                  'ProductId?': type('number.integer').describe(
                    'ID of the Product associated with this SKU.',
                  ),
                  'RefId?': type('string').describe(
                    'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
                  ),
                  'RewardValue?': type('number').describe(
                    'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
                  ),
                  'UnitMultiplier?': type('number').describe(
                    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
                  ),
                  'Videos?': type(type('string').describe('Video URL.'))
                    .array()
                    .describe('Videos URLs.'),
                  'WeightKg?': type('number').describe(
                    'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'Width?': type('number').describe('SKU real width.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU',
      tags: ['SKU'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    describeRoute({
      description:
        'Updates an existing SKU. \r\n\r\n### Request body example\r\n\r\n```json\r\n{\r\n   "Id": 310118448,\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 310118449,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "ActivateIfPossible": true,\r\n    "Name": "sku test",\r\n    "RefId": "1254789",\r\n    "PackagedHeight": 10.0,\r\n    "PackagedLength": 10.0,\r\n    "PackagedWidth": 10.0,\r\n    "PackagedWeightKg": 10.0,\r\n    "Height": null,\r\n    "Length": null,\r\n    "Width": null,\r\n    "WeightKg": null,\r\n    "CubicWeight": 0.1667,\r\n    "IsKit": false,\r\n    "CreationDate": "2020-04-22T12:12:47.5219561",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "123",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ActivateIfPossible: false,
                CommercialConditionId: 1,
                CreationDate: '2020-01-25T15:51:29.2614605',
                CubicWeight: 0.1667,
                EstimatedDateArrival: null,
                Height: 1,
                Id: 70,
                IsActive: false,
                IsKit: false,
                KitItensSellApart: false,
                Length: 1,
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: null,
                Name: 'Size 10',
                PackagedHeight: 10,
                PackagedLength: 10,
                PackagedWeightKg: 10,
                PackagedWidth: 10,
                ProductId: 42,
                RefId: 'B096QW8Y8Z',
                RewardValue: 0,
                UnitMultiplier: 2,
                Videos: ['https://www.youtube.com/'],
                WeightKg: 1,
                Width: 1,
              },
              schema: resolver(
                type({
                  'ActivateIfPossible?': type('boolean').describe(
                    'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
                  ),
                  'CommercialConditionId?': type('number.integer').describe(
                    'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
                  ),
                  'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
                  'CubicWeight?': type('number').describe(
                    '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
                  ),
                  'EstimatedDateArrival?': type('string | null').describe(
                    'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
                  ),
                  'Height?': type('number').describe('SKU real height.'),
                  'Id?': type('number.integer').describe('SKU unique identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Shows if the SKU is active (`true`) or not (`false`).',
                  ),
                  'IsKit?': type('boolean').describe(
                    'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
                  ),
                  'KitItensSellApart?': type('boolean').describe(
                    'Defines if Kit components can be sold apart.',
                  ),
                  'Length?': type('number').describe('SKU real length.'),
                  'ManufacturerCode?': type('string').describe(
                    'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
                  ),
                  'MeasurementUnit?': type('string').describe(
                    "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
                  ),
                  'ModalType?': type('string | null').describe(
                    'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
                  ),
                  'Name?': type('string').describe(
                    'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
                  ),
                  'PackagedHeight?': type('number').describe(
                    'Height used for shipping calculation.',
                  ),
                  'PackagedLength?': type('number').describe(
                    'Length used for shipping calculation.',
                  ),
                  'PackagedWeightKg?': type('number.integer').describe(
                    'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'PackagedWidth?': type('number').describe('Width used for shipping calculation.'),
                  'ProductId?': type('number.integer').describe(
                    'ID of the Product associated with this SKU.',
                  ),
                  'RefId?': type('string').describe(
                    'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
                  ),
                  'RewardValue?': type('number').describe(
                    'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
                  ),
                  'UnitMultiplier?': type('number').describe(
                    'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
                  ),
                  'Videos?': type(type('string').describe('Video URL.'))
                    .array()
                    .describe('Videos URLs.'),
                  'WeightKg?': type('number').describe(
                    'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
                  ),
                  'Width?': type('number').describe('SKU real width.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update SKU',
      tags: ['SKU'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'ActivateIfPossible?': type('boolean').describe(
          'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
        ),
        'CommercialConditionId?': type('number.integer').describe(
          'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
        ),
        'CreationDate?': type('string').describe("Date and time of the SKU's creation."),
        'CubicWeight?': type('number').describe(
          '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
        ),
        'EstimatedDateArrival?': type('string | null').describe(
          'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
        ),
        'Height?': type('number').describe('SKU real height.'),
        'IsActive?': type('boolean').describe(
          'Shows if the SKU is active (`true`) or not (`false`).',
        ),
        'IsKit?': type('boolean').describe(
          'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
        ),
        'KitItensSellApart?': type('boolean').describe(
          'Defines if Kit components can be sold apart.',
        ),
        'Length?': type('number').describe('SKU real length.'),
        'ManufacturerCode?': type('string').describe(
          'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
        ),
        'MeasurementUnit?': type('string').describe(
          "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
        ),
        'ModalType?': type('string | null').describe(
          'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
        ),
        Name: type('string').describe(
          'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
        ),
        PackagedHeight: type('number').describe('Height used for shipping calculation.'),
        PackagedLength: type('number').describe('Length used for shipping calculation.'),
        PackagedWeightKg: type('number.integer').describe(
          'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        PackagedWidth: type('number').describe('Width used for shipping calculation.'),
        ProductId: type('number.integer').describe('ID of the Product associated with this SKU.'),
        'RefId?': type('string').describe(
          'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
        ),
        'RewardValue?': type('number').describe(
          'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
        ),
        'UnitMultiplier?': type('number').describe(
          'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
        ),
        'Videos?': type(type('string').describe('URL')).array().describe('Videos URLs'),
        'WeightKg?': type('number').describe(
          'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
        ),
        'Width?': type('number').describe('SKU real width.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    describeRoute({
      description:
        'Retrieves existing SKU Attachments by SKU ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 97,\r\n        "AttachmentId": 1,\r\n        "SkuId": 1\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{ AttachmentId: 1, Id: 97, SkuId: 1 }],
              schema: resolver(
                type(
                  type({
                    'AttachmentId?': type('number.integer').describe('Attachment ID.'),
                    'Id?': type('number.integer').describe(
                      "Identifier of the SKU's association to the attachment.",
                    ),
                    'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
                  }).describe(
                    'Object containing information about the association between the SKU and the attachment.',
                  ),
                )
                  .array()
                  .describe(
                    'Array of objects with information about the association between the attachments and the SKU.',
                  ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Attachments by SKU ID',
      tags: ['SKU Attachment'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    describeRoute({
      description:
        'Retrieves an existing SKU Complement by its SKU ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 61,\r\n        "SkuId": 7,\r\n        "ParentSkuId": 1,\r\n        "ComplementTypeId": 1\r\n    }\r\n]\r\n```',
      operationId: 'GetSKUComplementbySKUID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }],
              schema: resolver(SkuComplementSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Complement by SKU ID',
      tags: ['SKU Complement'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    describeRoute({
      description:
        'Retrieves all the existing SKU Complements with the same Complement Type ID of a specific SKU. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 61,\r\n        "SkuId": 7,\r\n        "ParentSkuId": 1,\r\n        "ComplementTypeId": 1\r\n    }\r\n]\r\n```',
      operationId: 'GetSKUComplementsbyComplementTypeID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{ ComplementTypeId: 1, Id: 61, ParentSkuId: 1, SkuId: 7 }],
              schema: resolver(SkuComplementSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Complements by Complement Type ID',
      tags: ['SKU Complement'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        complementTypeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    describeRoute({
      description:
        'Retrieves the EAN of the SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    "1234567890123"\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['1234567890123'],
              schema: resolver(
                type(type('string').describe('EAN.'))
                  .array()
                  .describe('Array with EANs associated with the SKU.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get EAN by SKU ID',
      tags: ['SKU EAN'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    describeRoute({
      description: 'Deletes all EAN values of an SKU.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete all SKU EAN values',
      tags: ['SKU EAN'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    describeRoute({
      description: 'Creates or updates the EAN value of an SKU.',
      responses: { '200': { description: 'OK' } },
      summary: 'Create SKU EAN',
      tags: ['SKU EAN'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ean: 'string',
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    describeRoute({
      description: 'Deletes the EAN value of an SKU.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU EAN',
      tags: ['SKU EAN'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ean: 'string',
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    describeRoute({
      description:
        'Gets general information about all Files in the SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 549,\r\n        "ArchiveId": 155485,\r\n        "SkuId": 310118490,\r\n        "Name": "chimera-cat-quimera-5",\r\n        "IsMain": true,\r\n        "Label": "miau"\r\n    },\r\n    {\r\n        "Id": 550,\r\n        "ArchiveId": 155486,\r\n        "SkuId": 310118490,\r\n        "Name": "Gato-siames",\r\n        "IsMain": false,\r\n        "Label": "Gato siames"\r\n    },\r\n    {\r\n        "Id": 555,\r\n        "ArchiveId": 155491,\r\n        "SkuId": 310118490,\r\n        "Name": "Cat-Sleeping-Pics",\r\n        "IsMain": false,\r\n        "Label": null\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'ArchiveId?': type('number.integer').describe(
                      'Unique identifier of the Image.',
                    ),
                    'Id?': type('number.integer').describe(
                      'Unique identifier of the association of the Image to the SKU.',
                    ),
                    'IsMain?': type('boolean').describe(
                      'Defines if the Image is the Main Image of the SKU.',
                    ),
                    'Label?': type('string | null').describe('Image label.'),
                    'Name?': type('string').describe('Image name.'),
                    'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
                  }).describe("Object containing each SKU File's information."),
                )
                  .array()
                  .describe('Array with objects containing SKU Files information.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Files',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    describeRoute({
      description:
        'Creates a new Image for an SKU based on its URL or on a form-data request body. \r\n## Request body example\r\n\r\n```json\r\n{\r\n      "IsMain": true,\r\n      "Label": "",\r\n      "Name": "Royal-Canin-Feline-Urinary-SO",\r\n      "Text": null,\r\n      "Url": "https://1.bp.blogspot.com/_SLQk9aAv9-o/S7NNbJPv7NI/AAAAAAAAAN8/V1LcO0ViDc4/s1600/waterbottle.jpg"\r\n      \r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n      "Id": 503,\r\n      "ArchiveId": 155491,\r\n      "SkuId": 1,\r\n      "Name": "Royal-Canin-Feline-Urinary-SO",\r\n      "IsMain": true,\r\n      "Label": ""\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { ArchiveId: 155569, Id: 625, IsMain: true, Label: 'Main', SkuId: 123456 },
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer').describe(
                    'Unique identifier of the image file.',
                  ),
                  'Id?': type('number.integer').describe(
                    'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
                  ),
                  'IsMain?': type('boolean').describe(
                    'Set the image as the main image for the product.',
                  ),
                  'Label?': type('string').describe('Image label.'),
                  'SkuId?': type('number.integer').describe('SKU ID.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create SKU File',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    describeRoute({
      description: 'Deletes all SKU Image Files.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete All SKU Files',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    describeRoute({
      description:
        'Updates a new Image on an SKU based on its URL or on a form-data request body. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "IsMain": true,\r\n    "Label": null,\r\n    "Name": "toilet-paper",\r\n    "Text": null,\r\n    "Url": "https://images-na.ssl-images-amazon.com/images/I/81DLLXaGI7L._SL1500_.jpg"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 508,\r\n    "ArchiveId": 155491,\r\n    "SkuId": 7,\r\n    "IsMain": true,\r\n    "Label": null\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { ArchiveId: 155569, Id: 625, IsMain: true, Label: 'Main', SkuId: 123456 },
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer').describe(
                    'Unique identifier of the image file.',
                  ),
                  'Id?': type('number.integer').describe(
                    'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
                  ),
                  'IsMain?': type('boolean').describe(
                    'Set the image as the main image for the product.',
                  ),
                  'Label?': type('string').describe('Image label.'),
                  'SkuId?': type('number.integer').describe('SKU ID.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update SKU File',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SKUFileURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    describeRoute({
      description: 'Deletes a specific SKU Image File.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Image File',
      tags: ['SKU File'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuFileId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    describeRoute({
      description:
        'Retrieves information about an SKU\'s Specifications. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 427,\r\n        "SkuId": 7,\r\n        "FieldId": 32,\r\n        "FieldValueId": 131,\r\n        "Text": "500g"\r\n    },\r\n    {\r\n        "Id": 428,\r\n        "SkuId": 7,\r\n        "FieldId": 40,\r\n        "FieldValueId": 133,\r\n        "Text": "A"\r\n    }\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SKUSpecificationResponseSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Specifications',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    describeRoute({
      description:
        'Updates an existing Specification on an existing SKU. This endpoint only updates the `FieldValueId`. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Id": 65,\r\n  "SkuId": 21,\r\n  "FieldId": 32,\r\n  "FieldValueId": 131,\r\n  "Text": "Red"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 65,\r\n  "SkuId": 21,\r\n  "FieldId": 32,\r\n  "FieldValueId": 131,\r\n  "Text": "Red"\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SKUSpecificationResponseSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Update SKU Specification',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldId: type('number.integer').describe(
          'Specification unique identifier. This field cannot be updated.',
        ),
        FieldValueId: type('number.integer').describe(
          'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
        ),
        Id: type('number.integer').describe(
          'Specification and SKU association unique identifier. This field cannot be updated.',
        ),
        'SkuId?': type('number.integer').describe(
          'SKU unique identifier. This field cannot be updated.',
        ),
        'Text?': type('string').describe(
          'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    describeRoute({
      description:
        'Associates a previously created Specification to an SKU. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 65,\r\n    "FieldValueId": 138\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 730,\r\n    "SkuId": 31,\r\n    "FieldId": 65,\r\n    "FieldValueId": 138,\r\n    "Text": "Size"\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SKUSpecificationResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Associate SKU Specification',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldId: type('number.integer').describe('Specification ID.'),
        'FieldValueId?': type('number.integer').describe(
          'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    describeRoute({
      description: 'Deletes all SKU Specifications.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete all SKU Specifications',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    describeRoute({
      description: 'Deletes a specific SKU Specification.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Specification',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        specificationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    describeRoute({
      description:
        'Associates a specification to an SKU using specification name and group name. Automatically creates the informed group, specification and values if they had not been created before.\r\n\r\n ## Request body example\r\n\r\n```json\r\n{\r\n    "FieldName": "Size",\r\n    "GroupName": "Sizes",\r\n    "RootLevelSpecification": false,\r\n    "FieldValues": [\r\n        "M"\r\n        ]\r\n}\r\n```\r\n \r\n \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 419,\r\n        "SkuId": 5,\r\n        "FieldId": 22,\r\n        "FieldValueId": 62,\r\n        "Text": "M"\r\n    }\r\n]\r\n```\r\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'FieldId?': type('number.integer').describe('Specification ID.'),
                    'FieldValueId?': type('number.integer').describe(
                      'Current specification value ID.',
                    ),
                    'Id?': type('number.integer').describe(
                      'ID of the association of the SKU and the specification.',
                    ),
                    'SkuId?': type('number.integer').describe('SKU ID.'),
                    'Text?': type('string').describe('Current specification value text.'),
                  }).describe('Object with information of the specification.'),
                )
                  .array()
                  .describe('Array with information of all SKU specifications.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate SKU specification using specification name and group name',
      tags: ['SKU Specification'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        FieldName: type('string').describe('Specification name.'),
        FieldValues: type(type('string').describe('Specification value.'))
          .array()
          .describe(
            'Array of specification values. SKU Specifications must contain only one value.',
          ),
        GroupName: type('string').describe('Group name.'),
        RootLevelSpecification: type('boolean').describe('Root level specification.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit',
    describeRoute({
      description:
        'Retrieves general information about the components of an SKU Kit by SKU ID or Parent SKU ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 7,\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Id: 7,
                Quantity: 1,
                StockKeepingUnitId: 1,
                StockKeepingUnitParent: 7,
                UnitPrice: 50,
              },
              schema: resolver(SkuKitSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Kit by SKU ID or Parent SKU ID',
      tags: ['SKU Kit'],
    }),
    validator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentSkuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/stockkeepingunitkit',
    describeRoute({
      description:
        'Adds a component to a specific Kit. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n``` \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 7,\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Id: 7,
                Quantity: 1,
                StockKeepingUnitId: 1,
                StockKeepingUnitParent: 7,
                UnitPrice: 50,
              },
              schema: resolver(SkuKitSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create SKU Kit',
      tags: ['SKU Kit'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        Quantity: type('number.integer').describe('Component quantity.'),
        StockKeepingUnitId: type('number.integer').describe('Component SKU ID.'),
        StockKeepingUnitParent: type('number.integer').describe('SKU ID of the SKU Kit.'),
        UnitPrice: type('number').describe('Component price per unit.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    describeRoute({
      description:
        'Deletes all Kit’s components based on the Parent SKU ID or deletes a specific Kit’s component based on the SKU ID.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Kit by SKU ID or Parent SKU ID',
      tags: ['SKU Kit'],
    }),
    validator(
      'query',
      type({
        'skuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentSkuId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    describeRoute({
      description: 'Retrieves general information about a component of a Kit.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Id: 7,
                Quantity: 1,
                StockKeepingUnitId: 1,
                StockKeepingUnitParent: 7,
                UnitPrice: 50,
              },
              schema: resolver(SkuKitSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU Kit',
      tags: ['SKU Kit'],
    }),
    validator(
      'param',
      type({
        kitId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    describeRoute({
      description: 'Deletes a specific Kit’s component based on its Kit ID.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU Kit by KitId',
      tags: ['SKU Kit'],
    }),
    validator(
      'param',
      type({
        kitId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nCreates a new Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection. A Subcollection can be either “Exclusive” (all the products contained in it will not be used) or “Inclusive” (all the products contained in it will be used).\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 13,\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CollectionId: 151,
                Id: 17,
                Name: 'group 1',
                PreSale: false,
                Release: false,
                Type: 'Inclusive',
              },
              schema: resolver(
                type({
                  'CollectionId?': type('number.integer').describe('Collection ID.'),
                  'Id?': type('number.integer').describe('Subcollection ID.'),
                  'Name?': type('string').describe('Subcollection Name.'),
                  'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
                  'Release?': type('boolean').describe(
                    'Defines if the collection is a new released one.',
                  ),
                  'Type?': type('string').describe(
                    'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        CollectionId: type('number.integer').describe('SubCollection ID.'),
        Name: type('string').describe('SubCollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves information about a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 13,\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CollectionId: 151,
                Id: 17,
                Name: 'group 1',
                PreSale: false,
                Release: false,
                Type: 'Inclusive',
              },
              schema: resolver(
                type({
                  'CollectionId?': type('number.integer').describe('Collection ID.'),
                  'Id?': type('number.integer').describe('Subcollection ID.'),
                  'Name?': type('string').describe('Subcollection Name.'),
                  'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
                  'Release?': type('boolean').describe(
                    'Defines if the collection is a new released one.',
                  ),
                  'Type?': type('string').describe(
                    'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nUpdates a previously created Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n\r\n## Request or response body example\r\n\r\n```json\r\n{\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CollectionId: 151,
                Id: 17,
                Name: 'group 1',
                PreSale: false,
                Release: false,
                Type: 'Inclusive',
              },
              schema: resolver(
                type({
                  'CollectionId?': type('number.integer').describe('Collection ID.'),
                  'Id?': type('number.integer').describe('Subcollection ID.'),
                  'Name?': type('string').describe('Subcollection Name.'),
                  'PreSale?': type('boolean').describe('Defines if the collection is on PreSale.'),
                  'Release?': type('boolean').describe(
                    'Defines if the collection is a new released one.',
                  ),
                  'Type?': type('string').describe(
                    'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        CollectionId: type('number.integer').describe('Collection ID.'),
        Name: type('string').describe('Subcollection Name.'),
        PreSale: type('boolean').describe('Defines PreSale date.'),
        Release: type('boolean').describe('Defines Release date.'),
        Type: type('string').describe(
          'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a previously created Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single Brand to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "BrandId": 2000000\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "BrandId": 2000000\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'BrandId?': type('number.integer').describe('Unique identifier of the Brand.'),
                  'SubCollectionId?': type('number.integer').describe(
                    'Subcollection’s unique numerical identifier.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate Brand to Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({ BrandId: type('number.integer').describe('Unique identifier of a Brand.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a Brand from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Brand from Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        brandId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a Category from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Category from Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single Category to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "CategoryId": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'CategoryId?': type('number.integer').describe(
                    'Unique identifier of the Category.',
                  ),
                  'SubCollectionId?': type('number.integer').describe(
                    'Subcollection’s unique numerical identifier.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Associate Category to Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({ CategoryId: type('number.integer').describe('Unique identifier of a Category.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single SKU to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "SkuId": 1\r\n}\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'SkuId?': type('number.integer').describe('Unique identifier of the SKU.'),
                  'SubCollectionId?': type('number.integer').describe(
                    'Subcollection’s unique numerical identifier.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Add SKU to Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({ SkuId: type('number.integer').describe('Unique identifier of an SKU.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    describeRoute({
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes an SKU from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete SKU from Subcollection',
      tags: ['Legacy Subcollection'],
    }),
    validator(
      'param',
      type({
        subCollectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog/pvt/supplier',
    describeRoute({
      description:
        'Creates a new Supplier. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SupplierResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create Supplier',
      tags: ['Supplier'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    describeRoute({
      description:
        'Updates general information of an existing Supplier. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SupplierResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update Supplier',
      tags: ['Supplier'],
    }),
    validator(
      'param',
      type({
        supplierId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SupplierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    describeRoute({
      description: 'Deletes an existing Supplier.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Supplier',
      tags: ['Supplier'],
    }),
    validator(
      'param',
      type({
        supplierId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the Category Tree of your store. Get all the category levels registered in the Catalog or define the level up to which you want to get.  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "id": 1,\r\n        "name": "Alimentação",\r\n        "hasChildren": true,\r\n        "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao",\r\n        "children": [\r\n            {\r\n                "id": 6,\r\n                "name": "Bebedouro",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/bebedouro",\r\n                "children": [],\r\n                "Title": "Bebedouro para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 7,\r\n                "name": "Comedouro",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/comedouro",\r\n                "children": [],\r\n                "Title": "Comedouro para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 8,\r\n                "name": "Biscoitos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/biscoitos",\r\n                "children": [],\r\n                "Title": "Biscoitos para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 9,\r\n                "name": "Petiscos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/petiscos",\r\n                "children": [],\r\n                "Title": "Petiscos para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 10,\r\n                "name": "Ração Seca",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-seca",\r\n                "children": [],\r\n                "Title": "Ração Seca para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 11,\r\n                "name": "Ração Úmida",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-umida",\r\n                "children": [],\r\n                "Title": "Ração Úmida para Gatos",\r\n                "MetaTagDescription": ""\r\n            }\r\n        ],\r\n        "Title": "Alimentação para Gatos",\r\n        "MetaTagDescription": ""\r\n    },\r\n    {\r\n        "id": 2,\r\n        "name": "Brinquedos",\r\n        "hasChildren": true,\r\n        "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos",\r\n        "children": [\r\n            {\r\n                "id": 12,\r\n                "name": "Bolinhas",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/bolinhas",\r\n                "children": [],\r\n                "Title": "Bolinhas para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 13,\r\n                "name": "Ratinhos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/ratinhos",\r\n                "children": [],\r\n                "Title": "Ratinhos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 19,\r\n                "name": "Arranhador para gato",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/arranhador-para-gato",\r\n                "children": [],\r\n                "Title": "Brinquedo Arranhador para gatos",\r\n                "MetaTagDescription": "Arranhador gatos é indispensável no lar com felinos. Ideais para afiar as unhas e garantir a diversão"\r\n            }\r\n        ],\r\n        "Title": "Brinquedos para Gatos",\r\n        "MetaTagDescription": ""\r\n    }\r\n]\r\n```',
      operationId: 'CategoryTree',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  MetaTagDescription: '',
                  Title: 'Alimentação para Gatos',
                  children: [
                    {
                      MetaTagDescription: '',
                      Title: 'Bebedouro para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 6,
                      name: 'Bebedouro',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/bebedouro',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Comedouro para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 7,
                      name: 'Comedouro',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/comedouro',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Biscoitos para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 8,
                      name: 'Biscoitos',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/biscoitos',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Petiscos para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 9,
                      name: 'Petiscos',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/petiscos',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Ração Seca para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 10,
                      name: 'Ração Seca',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-seca',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Ração Úmida para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 11,
                      name: 'Ração Úmida',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-umida',
                    },
                  ],
                  hasChildren: true,
                  id: 1,
                  name: 'Alimentação',
                  url: 'https://lojadobreno.vtexcommercestable.com.br/alimentacao',
                },
                {
                  MetaTagDescription: '',
                  Title: 'Brinquedos para Gatos',
                  children: [
                    {
                      MetaTagDescription: '',
                      Title: 'Bolinhas para Gatos',
                      children: [],
                      hasChildren: false,
                      id: 12,
                      name: 'Bolinhas',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/brinquedos/bolinhas',
                    },
                    {
                      MetaTagDescription: '',
                      Title: 'Ratinhos',
                      children: [],
                      hasChildren: false,
                      id: 13,
                      name: 'Ratinhos',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/brinquedos/ratinhos',
                    },
                    {
                      MetaTagDescription:
                        'Arranhador gatos é indispensável no lar com felinos. Ideais para afiar as unhas e garantir a diversão',
                      Title: 'Brinquedo Arranhador para gatos',
                      children: [],
                      hasChildren: false,
                      id: 19,
                      name: 'Arranhador para gato',
                      url: 'https://lojadobreno.vtexcommercestable.com.br/brinquedos/arranhador-para-gato',
                    },
                  ],
                  hasChildren: true,
                  id: 2,
                  name: 'Brinquedos',
                  url: 'https://lojadobreno.vtexcommercestable.com.br/brinquedos',
                },
              ],
              schema: resolver(type(GetCategoryTreeSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Category Tree',
      tags: ['Category'],
    }),
    validator('param', type({ categoryLevels: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/variations/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves data about the product and all SKUs related to it by the product\'s ID.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "productId": 9,\r\n    "name": "Camisa Masculina",\r\n    "salesChannel": "2",\r\n    "available": true,\r\n    "displayMode": "lista",\r\n    "dimensions": [\r\n        "Cores",\r\n        "Tamanho",\r\n        "País de origem",\r\n        "Gênero"\r\n    ],\r\n    "dimensionsInputType": {\r\n        "Cores": "Combo",\r\n        "Tamanho": "Combo",\r\n        "País de origem": "Combo",\r\n        "Gênero": "Combo"\r\n    },\r\n    "dimensionsMap": {\r\n        "Cores": [\r\n            "Amarelo",\r\n            "Azul",\r\n            "Vermelho"\r\n        ],\r\n        "Tamanho": [\r\n            "P",\r\n            "M",\r\n            "G"\r\n        ],\r\n        "País de origem": [\r\n            "Brasil"\r\n        ],\r\n        "Gênero": [\r\n            "Masculino"\r\n        ]\r\n    },\r\n    "skus": [\r\n        {\r\n            "sku": 310118454,\r\n            "skuname": "Amarela - G",\r\n            "dimensions": {\r\n                "Cores": "Amarelo",\r\n                "Tamanho": "G",\r\n                "País de origem": "Brasil",\r\n                "Gênero": "Masculino"\r\n            },\r\n            "available": false,\r\n            "availablequantity": 0,\r\n            "cacheVersionUsedToCallCheckout": null,\r\n            "listPriceFormated": "R$ 0,00",\r\n            "listPrice": 0,\r\n            "taxFormated": "R$ 0,00",\r\n            "taxAsInt": 0,\r\n            "bestPriceFormated": "R$ 9.999.876,00",\r\n            "bestPrice": 999987600,\r\n            "spotPrice": 999987600,\r\n            "installments": 0,\r\n            "installmentsValue": 0,\r\n            "installmentsInsterestRate": null,\r\n            "image": "https://lojadobreno.vteximg.com.br/arquivos/ids/155467-292-292/image-5d7ad76ad1954c53adecab4138319034.jpg?v=637321899584500000",\r\n            "sellerId": "1",\r\n            "seller": "lojadobreno",\r\n            "measures": {\r\n                "cubicweight": 1.0000,\r\n                "height": 5.0000,\r\n                "length": 20.0000,\r\n                "weight": 200.0000,\r\n                "width": 20.0000\r\n            },\r\n            "unitMultiplier": 1.0000,\r\n            "rewardValue": 0\r\n        },\r\n        {\r\n            "sku": 310118455,\r\n            "skuname": "Vermelha - M",\r\n            "dimensions": {\r\n                "Cores": "Vermelho",\r\n                "Tamanho": "M",\r\n                "País de origem": "Brasil",\r\n                "Gênero": "Masculino"\r\n            },\r\n            "available": true,\r\n            "availablequantity": 99999,\r\n            "cacheVersionUsedToCallCheckout": "38395F1AEF59DF5CEAEDE472328145CD_",\r\n            "listPriceFormated": "R$ 0,00",\r\n            "listPrice": 0,\r\n            "taxFormated": "R$ 0,00",\r\n            "taxAsInt": 0,\r\n            "bestPriceFormated": "R$ 20,00",\r\n            "bestPrice": 2000,\r\n            "spotPrice": 2000,\r\n            "installments": 1,\r\n            "installmentsValue": 2000,\r\n            "installmentsInsterestRate": 0,\r\n            "image": "https://lojadobreno.vteximg.com.br/arquivos/ids/155468-292-292/image-601a6099aace48b89d26fc9f22e8e611.jpg?v=637321906602470000",\r\n            "sellerId": "pedrostore",\r\n            "seller": "pedrostore",\r\n            "measures": {\r\n                "cubicweight": 0.4167,\r\n                "height": 5.0000,\r\n                "length": 20.0000,\r\n                "weight": 200.0000,\r\n                "width": 20.0000\r\n            },\r\n            "unitMultiplier": 1.0000,\r\n            "rewardValue": 0\r\n        }\r\n    ]\r\n}\r\n```',
      operationId: 'ProductVariations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'available?': type('boolean').describe(
                    'Defines if the product is available (`true`) or not (`false`).',
                  ),
                  'dimensions?': type(type('string').describe('Name of the SKU specification.'))
                    .array()
                    .describe('Lists SKU specifications.'),
                  'dimensionsInputType?': type({ '[string]': 'string' }).describe(
                    'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
                  ),
                  'dimensionsMap?': type({ '[string]': 'unknown[]' }).describe(
                    'Lists SKU specifications and their possible values inside arrays.',
                  ),
                  'displayMode?': type('string').describe(
                    'Defines the mannner SKUs are displayed.',
                  ),
                  'name?': type('string').describe('Product name.'),
                  'productId?': type('number.integer').describe(
                    'Product’s unique numerical identifier.',
                  ),
                  'salesChannel?': type('string').describe('Trade policy ID.'),
                  'skus?': type(
                    type({
                      'available?': type('boolean').describe(
                        'Defines if the SKU is available (`true`) or not (`false`).',
                      ),
                      'availablequantity?': type('number.integer').describe(
                        'Available quantity of the SKU in stock.',
                      ),
                      'bestPrice?': type('number.integer').describe('Best price.'),
                      'bestPriceFormated?': type('string').describe(
                        'Best price formatted according to the valid currency.',
                      ),
                      'cacheVersionUsedToCallCheckout?': type('string | null').describe(
                        'Cache version used to call Checkout.',
                      ),
                      'dimensions?': type({ '[string]': 'string' }).describe(
                        'Lists SKU specifications and their respective values.',
                      ),
                      'image?': type('string').describe('SKU image URL.'),
                      'installments?': type('number.integer').describe('Number of installments.'),
                      'installmentsInsterestRate?': type('number.integer | null').describe(
                        'Interest rate of installments.',
                      ),
                      'installmentsValue?':
                        type('number.integer').describe('Value of installments.'),
                      'listPrice?': type('number.integer').describe('List price.'),
                      'listPriceFormated?': type('string').describe(
                        'List price formatted according to the valid currency.',
                      ),
                      'measures?': type({
                        'cubicweight?': type('number').describe('Cubic weight.'),
                        'height?': type('number').describe('Height.'),
                        'length?': type('number').describe('Length.'),
                        'weight?': type('number').describe('Weight.'),
                        'width?': type('number').describe('Width.'),
                      }).describe('SKU measures.'),
                      'rewardValue?': type('number.integer').describe(
                        'SKU reward value for rewards program.',
                      ),
                      'sellerId?': type('string').describe('Seller ID.'),
                      'sku?': type('number.integer').describe('SKU ID.'),
                      'skuname?': type('string').describe('SKU Name.'),
                      'spotPrice?': type('number.integer').describe('Spot price.'),
                      'taxAsInt?': type('number.integer').describe('Tax value.'),
                      'taxFormated?': type('string').describe(
                        'Tax value formatted according to the valid currency.',
                      ),
                      'unitMultiplier?': type('number').describe('SKU Unit Multiplier.'),
                    }).describe('Object containing information about a specific SKU.'),
                  )
                    .array()
                    .describe("Array containing information about the product's SKUs."),
                }).describe('Response body.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get Product's SKUs by Product ID",
      tags: ['Product'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a specific sales channel by its ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Loja Principal",\r\n    "IsActive": true,\r\n    "ProductClusterId": null,\r\n    "CountryCode": "BRA",\r\n    "CultureInfo": "pt-BR",\r\n    "TimeZone": "E. South America Standard Time",\r\n    "CurrencyCode": "BRL",\r\n    "CurrencySymbol": "R$",\r\n    "CurrencyLocale": 1046,\r\n    "CurrencyFormatInfo": {\r\n        "CurrencyDecimalDigits": 1,\r\n        "CurrencyDecimalSeparator": ",",\r\n        "CurrencyGroupSeparator": ".",\r\n        "CurrencyGroupSize": 3,\r\n        "StartsWithCurrencySymbol": true\r\n    },\r\n    "Origin": null,\r\n    "Position": 2,\r\n    "ConditionRule": null,\r\n    "CurrencyDecimalDigits": 1\r\n}\r\n```',
      operationId: 'SalesChannelbyId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ConditionRule?': type('string | null').describe(
                    'Defines what is the conditional rule to activate de Sales Channel.',
                  ),
                  'CountryCode?': type('string').describe(
                    'Country Code in ISO 3166-1 alfa-3 Standard.',
                  ),
                  'CultureInfo?': type('string').describe(
                    'Language Country code in LCIDstring Standard.',
                  ),
                  'CurrencyCode?': type('string').describe('Currency Code in ISO 4217 standard.'),
                  'CurrencyDecimalDigits?': type('number.integer').describe(
                    'Quantity of Currency Decimal Digits.',
                  ),
                  'CurrencyFormatInfo?': type({
                    'CurrencyDecimalDigits?': type('number.integer').describe(
                      'Quantity of Currency Decimal Digits.',
                    ),
                    'CurrencyDecimalSeparator?': type('string').describe(
                      'Defines which Currency Decimal Separator will be applied.',
                    ),
                    'CurrencyGroupSeparator?': type('string').describe(
                      'Defines which Currency Group Separator will be applied.',
                    ),
                    'CurrencyGroupSize?': type('number.integer').describe(
                      'Define how many characters will be grouped.',
                    ),
                    'StartsWithCurrencySymbol?': type('boolean').describe(
                      'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                    ),
                  }).describe('Object with currency format.'),
                  'CurrencyLocale?': type('number.integer').describe(
                    'Currency Locale Code in LCID standard.',
                  ),
                  'CurrencySymbol?': type('string').describe('Currency symbol.'),
                  'Id?': type('number.integer').describe('Sales Channel unique identifier.'),
                  'IsActive?': type('boolean').describe(
                    'Defines if the Sales Channel is active (`true`) or not (`false`).',
                  ),
                  'Name?': type('string').describe('Sales Channel name.'),
                  'Origin?': type('string | null').describe(
                    'Origin of products in the Sales Channel.',
                  ),
                  'Position?': type('number.integer | null').describe(
                    'Defines the position on index.',
                  ),
                  'ProductClusterId?': type('number.integer | null').describe(
                    'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
                  ),
                  'TimeZone?': type('string').describe('Name of Time Zone.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Sales Channel by ID',
      tags: ['Sales Channel'],
    }),
    validator('param', type({ salesChannelId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
    describeRoute({
      deprecated: false,
      description:
        'Receives a list of Reference IDs and returns a list with the corresponding SKU IDs.\r\n\r\n>⚠️ The list of Reference IDs in the request body cannot have repeated Reference IDs, or the API will return an error 500. \r\n\r\n## Request body example\r\n\r\n```json\r\n[\r\n    "123",\r\n    "D25133K-B2",\r\n    "14-556",\r\n    "DCF880L2-BR"\r\n]\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "123": "435",\r\n    "D25133K-B2": "4351",\r\n    "14-556": "3155",\r\n    "DCF880L2-BR": "4500"\r\n}\r\n```',
      operationId: 'SkuIdlistbyRefIdlist',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                '123': '435',
                '14-556': '3155',
                'D25133K-B2': '4351',
                'DCF880L2-BR': '4500',
              },
              schema: resolver(
                type({ '[string]': type('string').describe('Reference ID.') }).describe(
                  'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '189', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Thu, 31 May 2018 14:45:26 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.5', schema: { type: 'string' } },
              },
            },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'prtapi-v1.4.974-stable+738', schema: { type: 'string' } },
              },
            },
            no: {
              content: { 'text/plain': { example: '-86FN1DUJ89D', schema: { type: 'string' } } },
            },
            p3p: {
              content: {
                'text/plain': {
                  example: 'policyref="/w3c/p3p.xml",CP="ADMa OUR NOR CNT NID DSP NOI COR"',
                  schema: { type: 'string' },
                },
              },
            },
            powered: { content: { 'text/plain': { example: 'vtex', schema: { type: 'string' } } } },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '0e0702f1-95e7-4e2b-97cf-0a370aa78abb',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve SKU ID list by Reference ID list',
      tags: ['SKU'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type(type('string').describe('SKU Reference ID.'))
        .array()
        .describe(
          "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves all specifications from a category by its ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Name": "Specification A",\r\n        "CategoryId": 1,\r\n        "FieldId": 33,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification B",\r\n        "CategoryId": 1,\r\n        "FieldId": 34,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification C",\r\n        "CategoryId": 1,\r\n        "FieldId": 35,\r\n        "IsActive": false,\r\n        "IsStockKeepingUnit": false\r\n    }\r\n]\r\n```',
      operationId: 'SpecificationsByCategoryId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  CategoryId: 1,
                  FieldId: 33,
                  IsActive: true,
                  IsStockKeepingUnit: false,
                  Name: 'Specification A',
                },
                {
                  CategoryId: 1,
                  FieldId: 34,
                  IsActive: true,
                  IsStockKeepingUnit: false,
                  Name: 'Specification B',
                },
                {
                  CategoryId: 1,
                  FieldId: 35,
                  IsActive: false,
                  IsStockKeepingUnit: false,
                  Name: 'Specification C',
                },
              ],
              schema: resolver(CategorySpecificationSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specifications By Category ID',
      tags: ['Category Specification'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    describeRoute({
      deprecated: false,
      description:
        'Lists all specifications including the current category and the level zero specifications from a category by its ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Name": "Specification A",\r\n        "CategoryId": 1,\r\n        "FieldId": 33,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification B",\r\n        "CategoryId": 1,\r\n        "FieldId": 34,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification C",\r\n        "CategoryId": 1,\r\n        "FieldId": 35,\r\n        "IsActive": false,\r\n        "IsStockKeepingUnit": false\r\n    }\r\n]\r\n```',
      operationId: 'SpecificationsTreeByCategoryId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  CategoryId: 1,
                  FieldId: 33,
                  IsActive: true,
                  IsStockKeepingUnit: false,
                  Name: 'Specification A',
                },
                {
                  CategoryId: 1,
                  FieldId: 34,
                  IsActive: true,
                  IsStockKeepingUnit: false,
                  Name: 'Specification B',
                },
                {
                  CategoryId: 1,
                  FieldId: 35,
                  IsActive: false,
                  IsStockKeepingUnit: false,
                  Name: 'Specification C',
                },
              ],
              schema: resolver(CategorySpecificationSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specifications Tree By Category ID',
      tags: ['Category Specification'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves details from a specification field by this field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Get Specification](https://developers.vtex.com/vtex-rest-api/reference/get_api-catalog-pvt-specification-specificationid) instead.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "FieldId": 88,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "FieldTypeName": "Texto",\r\n    "FieldValueId": null,\r\n    "Description": "Composition of the product.",\r\n    "IsStockKeepingUnit": false,\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": false,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": null,\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n',
      operationId: 'SpecificationsField',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                CategoryId: 4,
                DefaultValue: null,
                Description: 'Composition of the product.',
                FieldGroupId: 20,
                FieldGroupName: 'Clothes specifications',
                FieldId: 88,
                FieldTypeId: 1,
                FieldTypeName: 'Texto',
                FieldValueId: null,
                IsActive: true,
                IsFilter: true,
                IsOnProductDetails: false,
                IsRequired: true,
                IsSideMenuLinkActive: true,
                IsStockKeepingUnit: false,
                IsTopMenuLinkActive: false,
                IsWizard: false,
                Name: 'Material',
                Position: 1,
              },
              schema: resolver(
                type({
                  'DefaultValue?': type('string | null').describe('Specification default value.'),
                  'Description?': 'string | null',
                  'FieldGroupId?': type('number.integer').describe(
                    'ID of the group of specifications that contains the new specification.',
                  ),
                  'FieldGroupName?': type('string').describe('Specification Field Group Name.'),
                  'FieldId?': type('number.integer').describe('Specification field ID.'),
                  'FieldTypeId?': type('number.integer').describe(
                    'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
                  ),
                  'FieldTypeName?': type('string').describe(
                    'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
                  ),
                  'FieldValueId?':
                    type('number.integer | null').describe('Specification value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Enable (`true`) or disable (`false`) specification.',
                  ),
                  'IsFilter?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
                  ),
                  'IsOnProductDetails?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
                  ),
                  'IsRequired?': type('boolean').describe(
                    'Makes the specification mandatory (`true`) or optional (`false`).',
                  ),
                  'IsSideMenuLinkActive?': type('boolean').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
                  ),
                  'IsStockKeepingUnit?': type('boolean').describe(
                    'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
                  ),
                  'IsTopMenuLinkActive?': type('boolean').describe(
                    "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
                  ),
                  'IsWizard?': 'boolean | null',
                  'Name?': type('string').describe('Specification field name.'),
                  'Position?': type('number.integer').describe(
                    'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification Field',
      tags: ['Specification Field'],
    }),
    validator(
      'param',
      type({
        fieldId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    describeRoute({
      deprecated: false,
      description:
        'Gets a list of all specification values from a Specification Field by this field\'s ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "FieldValueId": 52,\r\n        "Value": "0 a 6 meses",\r\n        "IsActive": true,\r\n        "Position": 1\r\n    },\r\n    {\r\n        "FieldValueId": 53,\r\n        "Value": "1 a 2 anos",\r\n        "IsActive": true,\r\n        "Position": 4\r\n    },\r\n    {\r\n        "FieldValueId": 54,\r\n        "Value": "3 a 4 anos",\r\n        "IsActive": true,\r\n        "Position": 3\r\n    },\r\n    {\r\n        "FieldValueId": 55,\r\n        "Value": "5 a 6 anos",\r\n        "IsActive": true,\r\n        "Position": 2\r\n    },\r\n    {\r\n        "FieldValueId": 56,\r\n        "Value": "7 a 8 anos",\r\n        "IsActive": true,\r\n        "Position": 5\r\n    },\r\n    {\r\n        "FieldValueId": 57,\r\n        "Value": "9 a 10 anos",\r\n        "IsActive": true,\r\n        "Position": 6\r\n    },\r\n    {\r\n        "FieldValueId": 58,\r\n        "Value": "Acima de 10 anos",\r\n        "IsActive": true,\r\n        "Position": 7\r\n    }\r\n]\r\n```',
      operationId: 'SpecificationsValuesByFieldId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { FieldValueId: 52, IsActive: true, Position: 1, Value: '0 a 6 meses' },
                { FieldValueId: 53, IsActive: true, Position: 4, Value: '1 a 2 anos' },
                { FieldValueId: 54, IsActive: true, Position: 3, Value: '3 a 4 anos' },
                { FieldValueId: 55, IsActive: true, Position: 2, Value: '5 a 6 anos' },
                { FieldValueId: 56, IsActive: true, Position: 5, Value: '7 a 8 anos' },
                { FieldValueId: 57, IsActive: true, Position: 6, Value: '9 a 10 anos' },
                { FieldValueId: 58, IsActive: true, Position: 7, Value: 'Acima de 10 anos' },
              ],
              schema: resolver(type(GetSpecFieldValueSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification Values By Field ID',
      tags: ['Specification Field Value'],
    }),
    validator(
      'param',
      type({
        fieldId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves details from a specification group by the ID of the group. \r\n## Response body example\r\n\r\n```json\r\n{\r\n  "CategoryId": 1,\r\n  "Id": 6,\r\n  "Name": "Sizes",\r\n  "Position": 3\r\n}\r\n```',
      operationId: 'SpecificationsGroupGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { CategoryId: 1, Id: 6, Name: 'Sizes', Position: 3 },
              schema: resolver(SpecificationsGroupSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification Group',
      tags: ['Specification Group'],
    }),
    validator('param', type({ groupId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/list',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves all Brands registered in the store\'s Catalog. \r\n>⚠️ This route\'s response is limited to 20k results. If you need to obtain more results, please use the [Get Brand List](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-brand-list) endpoint instead to get a paginated response. \r\n## Response body example\r\n\r\n```json\r\n[\r\n  {\r\n    "id": 9280,\r\n    "name": "Brand",\r\n    "isActive": true,\r\n    "title": "Brand",\r\n    "metaTagDescription": "Brand",\r\n    "imageUrl": null\r\n  },\r\n  {\r\n    "id": 2000000,\r\n    "name": "Orma Carbon",\r\n    "isActive": true,\r\n    "title": "Orma Carbon",\r\n    "metaTagDescription": "Orma Carbon",\r\n    "imageUrl": null\r\n  },\r\n  {\r\n    "id": 2000001,\r\n    "name": "Pedigree",\r\n    "isActive": true,\r\n    "title": "Pedigree",\r\n    "metaTagDescription": "",\r\n    "imageUrl": null\r\n  }\r\n]\r\n```',
      operationId: 'BrandList',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  id: 9280,
                  imageUrl: null,
                  isActive: true,
                  metaTagDescription: 'Brand',
                  name: 'Brand',
                  title: 'Brand',
                },
                {
                  id: 2000000,
                  imageUrl: null,
                  isActive: true,
                  metaTagDescription: 'Orma Carbon',
                  name: 'Orma Carbon',
                  title: 'Orma Carbon',
                },
                {
                  id: 2000001,
                  imageUrl: null,
                  isActive: true,
                  metaTagDescription: '',
                  name: 'Pedigree',
                  title: 'Pedigree',
                },
              ],
              schema: resolver(
                type(BrandGetSchema)
                  .array()
                  .describe('An array with all brands registered in the store.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand List',
      tags: ['Brand'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/pagedlist',
    describeRoute({
      description:
        'Retrieves all Brands registered in the store\'s Catalog by page number.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "items": [\r\n    {\r\n      "id": 2000000,\r\n      "name": "Farm",\r\n      "isActive": true,\r\n      "title": "Farm",\r\n      "metaTagDescription": "Farm",\r\n      "imageUrl": null\r\n    },\r\n    {\r\n      "id": 2000001,\r\n      "name": "Adidas",\r\n      "isActive": true,\r\n      "title": "",\r\n      "metaTagDescription": "",\r\n      "imageUrl": null\r\n    },\r\n    {\r\n      "id": 2000002,\r\n      "name": "Brastemp",\r\n      "isActive": true,\r\n      "title": "Brastemp",\r\n      "metaTagDescription": "Brastemp",\r\n      "imageUrl": null\r\n    }\r\n  ],\r\n    "paging": {\r\n      "page": 1,\r\n        "perPage": 3,\r\n          "total": 6,\r\n            "pages": 2\r\n    }\r\n}\r\n```',
      operationId: 'BrandListPerPage',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    id: 2000000,
                    imageUrl: null,
                    isActive: true,
                    metaTagDescription: 'Farm',
                    name: 'Farm',
                    title: 'Farm',
                  },
                  {
                    id: 2000001,
                    imageUrl: null,
                    isActive: true,
                    metaTagDescription: '',
                    name: 'Adidas',
                    title: '',
                  },
                  {
                    id: 2000002,
                    imageUrl: null,
                    isActive: true,
                    metaTagDescription: 'Brastemp',
                    name: 'Brastemp',
                    title: 'Brastemp',
                  },
                ],
                paging: { page: 1, pages: 2, perPage: 3, total: 6 },
              },
              schema: resolver(
                type({
                  items: type(BrandGetSchema)
                    .array()
                    .describe("Array of objects with information of the store's brands."),
                  paging: type({
                    page: type('number.integer').describe('Page number of the brand list.'),
                    pages: type('number.integer').describe('Total number of pages.'),
                    perPage: type('number.integer').describe('Quantity of brands per page.'),
                    total: type('number.integer').describe('Total of brands in the store.'),
                  }).describe('Object with pagination information.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand List Per Page',
      tags: ['Brand'],
    }),
    validator(
      'query',
      type({
        pageSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/brand/:brandId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a specific Brand by its ID.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "id": 7000000,\r\n  "name": "Pedigree",\r\n  "isActive": true,\r\n  "title": "Pedigree",\r\n  "metaTagDescription": "Pedigree",\r\n  "imageUrl": null\r\n}\r\n```',
      operationId: 'Brand',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: 7000000,
                imageUrl: null,
                isActive: true,
                metaTagDescription: 'Pedigree',
                name: 'Pedigree',
                title: 'Pedigree',
              },
              schema: resolver(BrandGetSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand',
      tags: ['Brand'],
    }),
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search',
    describeRoute({
      description: 'Retrieves a list of all collections matching a filter.',
      operationId: 'GET-AllCollections',
      responses: { '200': { description: 'OK' } },
      summary: 'Get All Collections',
      tags: ['Collection Beta'],
    }),
    validator(
      'query',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pageSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        orderByAsc: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    describeRoute({
      description: 'Retrieves a list of collections matching a filter.',
      operationId: 'GET-Collectionsbyseachterms',
      responses: { '200': { description: 'OK' } },
      summary: 'Get Collections by search terms',
      tags: ['Collection Beta'],
    }),
    validator('param', type({ searchTerms: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderByAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/list',
    describeRoute({
      description:
        'Lists all commercial conditions on the store. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1,\r\n        "Name": "Padrão",\r\n        "IsDefault": true\r\n    },\r\n    {\r\n        "Id": 2,\r\n        "Name": "Teste Fast",\r\n        "IsDefault": false\r\n    }\r\n]\r\n```',
      operationId: 'GetAllCommercialConditions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'Id?': type('number.integer').describe('Commercial condition ID.'),
                    'IsDefault?': type('boolean').describe(
                      'Defines if the commercial condition is default (`true`) or not (`false`).',
                    ),
                    'Name?': type('string').describe('Commercial condition name.'),
                  }).describe('Object with information of the commercial condition.'),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all commercial conditions',
      tags: ['Commercial Conditions'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    describeRoute({
      description:
        'Retrieves information of a commercial condition by its ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Padrão",\r\n    "IsDefault": true\r\n}\r\n```',
      operationId: 'GetCommercialConditions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'Id?': type('number.integer').describe('Commercial condition ID.'),
                  'IsDefault?': type('boolean').describe(
                    'If the commercial condition is default (`true`) or not (`false`).',
                  ),
                  'Name?': type('string').describe('Commercial condition name.'),
                }).describe('Object with information of the commercial condition.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get commercial condition',
      tags: ['Commercial Conditions'],
    }),
    validator(
      'param',
      type({
        commercialConditionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve details of a Product\'s Indexed Information in XML format. \r\n## Response body example\r\n\r\n```xml\r\n"\r\n<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>\\n\r\n<response>\\n\r\n    <lst name=\\"responseHeader\\">\r\n        <bool name=\\"zkConnected\\">true</bool>\r\n        <int name=\\"status\\">0</int>\r\n        <int name=\\"QTime\\">2</int>\r\n        <lst name=\\"params\\">\r\n            <str name=\\"fl\\">*</str>\r\n            <arr name=\\"fq\\">\r\n                <str>instanceId:394dbdc8-b1f4-4dea-adfa-1ec104f3bfe1</str>\r\n                <str>productId:1</str>\r\n            </arr>\r\n        </lst>\r\n    </lst>\r\n    <result name=\\"response\\" numFound=\\"0\\" start=\\"0\\" maxScore=\\"0.0\\"></result>\r\n    <lst name=\\"facet_counts\\">\r\n        <lst name=\\"facet_queries\\"/>\r\n        <lst name=\\"facet_fields\\"/>\r\n        <lst name=\\"facet_ranges\\"/>\r\n        <lst name=\\"facet_intervals\\"/>\r\n        <lst name=\\"facet_heatmaps\\"/></lst>\\n\r\n</response>\\n"\r\n```',
      operationId: 'IndexedInfo',
      responses: { '200': { content: { xml: {} }, description: 'OK' } },
      summary: 'Get Product Indexed Information',
      tags: ['Product Indexing'],
    }),
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    describeRoute({
      description:
        "Retrieves the IDs of products and SKUs. \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.",
      operationId: 'ProductAndSkuIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  '1': [1, 123456, 310118449, 310118489, 7, 2],
                  '2': [3, 310118450, 310118451, 4, 8],
                  '3': [5],
                  '4': [310118448],
                  '5': [310118465],
                  '6': [],
                  '7': [310118452],
                  '8': [310118453, 310118459, 310118463],
                  '9': [
                    310118454, 310118455, 310118456, 310118457, 310118458, 310118460, 310118461,
                    310118462, 310118464,
                  ],
                  '10': [],
                  '11': [],
                  '12': [310118490],
                },
                range: { from: 1, to: 20, total: 12 },
              },
              schema: resolver(
                type({
                  'data?': type({
                    'Product ID?': type({
                      'SKU ID.?': type('number.integer').describe('Product SKU ID.'),
                    }).describe('Array with SKU IDs of a certain product.'),
                  }).describe(
                    'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
                  ),
                  'range?': type({
                    'from?': type('number.integer').describe('Initial product ID.'),
                    'to?': type('number.integer').describe('Final product ID.'),
                    'total?': type('number.integer').describe('Total quantity of SKUs.'),
                  }).describe('Object with information about the product and SKUs list.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product and SKU IDs',
      tags: ['Product'],
    }),
    validator(
      'query',
      type({
        'categoryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        '_from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productget/:productId',
    describeRoute({
      description:
        "Retrieves a specific product's general information as name, description and the trade policies that it is included.",
      operationId: 'ProductandTradePolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                AdWordsRemarketingCode: '',
                BrandId: 2000000,
                CategoryId: 10,
                DepartmentId: 1,
                Description: 'Descrição.',
                DescriptionShort: '',
                Id: 1,
                IsActive: true,
                IsVisible: true,
                KeyWords: 'bbbbbbbbbbbb*, a@',
                LinkId: 'racao-royal-canin-feline-urinary',
                ListStoreId: [1, 2, 3],
                LomadeeCampaignCode: '',
                MetaTagDescription: 'Descrição.',
                Name: 'Ração Royal Canin Feline Urinary',
                RefId: '',
                ReleaseDate: '2020-01-06T00:00:00',
                ShowWithoutStock: true,
                SupplierId: 1,
                TaxCode: '',
                Title: 'Ração Royal Canin Feline Urinary',
              },
              schema: resolver(
                type({
                  'AdWordsRemarketingCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'BrandId?': type('number.integer').describe('Product brand ID.'),
                  'CategoryId?': type('number.integer').describe('Product category ID.'),
                  'DepartmentId?': type('number.integer').describe('Product department ID.'),
                  'Description?': type('string').describe('Product description.'),
                  'DescriptionShort?': type('string').describe('Product complement name.'),
                  'Id?': type('number.integer').describe('Product ID.'),
                  'IsActive?': type('boolean').describe(
                    'If the product is active (`true`) or not (`false`) at the store.',
                  ),
                  'IsVisible?': type('boolean').describe('If the Product is visible on the store.'),
                  'KeyWords?': type('string').describe('Substitutes words for the product.'),
                  'LinkId?': type('string').describe('Product text link.'),
                  'ListStoreId?': type('unknown[]').describe(
                    'List with the Trade Policies IDs that the product is included.',
                  ),
                  'LomadeeCampaignCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'MetaTagDescription?': type('string').describe('Product meta tag description.'),
                  'Name?': type('string').describe("Product's name. Limited to 150 characters."),
                  'RefId?': type('string').describe('Product referecial code.'),
                  'ReleaseDate?': type('string').describe('Product release date.'),
                  'ShowWithoutStock?': type('boolean').describe(
                    'Defines if the Product will remain being shown in the store even if it’s out of stock.',
                  ),
                  'SupplierId?': type('number.integer').describe('Product supplier ID.'),
                  'TaxCode?': type('string').describe('Product fiscal code.'),
                  'Title?': type('string').describe(
                    "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product and its general context',
      tags: ['Product'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a specific product by its Reference ID.',
      operationId: 'ProductbyRefId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                AdWordsRemarketingCode: '',
                BrandId: 9280,
                CategoryId: 9287,
                DepartmentId: 9287,
                Description:
                  "The Black and Decker LD120-VoltA 20-Volt Max Lithium Drill/Driver with 30 Accessories come with the Black and Decker 20-volt max Lithium Ion Battery. These batteries are always ready, holding a charge up to 18 months. This drill provides an extra level of control with a 24 position clutch that helps to prevent stripping and overdriving screws. It has a soft grip handle that provides added comfort during use and a light weight to prevent user fatigue. This drill is ideal for drilling and screwdriving through wood, metal, and plastic. The LD120-VoltA set includes: LD120 20-Volt MAX Lithium Drill/Driver, (1) LB20 20-Volt MAX Lithium Ion Battery, (1) LCS20 Charger, (6) Brad Point Drill Bits, (10) 1-Inch Screwdriving Bits, (9) 2-Inch Screwdriving Bits, (4) Nut Drivers, (1) Magnetic Bit Tip Holder and is backed by Black and Decker's 2 year limited warranty.",
                DescriptionShort:
                  "The Black and Decker LD120-VoltA 20-Volt Max Lithium Drill/Driver with 30 Accessories come with the Black and Decker 20-volt max Lithium Ion Battery. These batteries are always ready, holding a charge up to 18 months. This drill provides an extra level of control with a 24 position clutch that helps to prevent stripping and overdriving screws. It has a soft grip handle that provides added comfort during use and a light weight to prevent user fatigue. This drill is ideal for drilling and screwdriving through wood, metal, and plastic. The LD120-VoltA set includes: LD120 20-Volt MAX Lithium Drill/Driver, (1) LB20 20-Volt MAX Lithium Ion Battery, (1) LCS20 Charger, (6) Brad Point Drill Bits, (10) 1-Inch Screwdriving Bits, (9) 2-Inch Screwdriving Bits, (4) Nut Drivers, (1) Magnetic Bit Tip Holder and is backed by Black and Decker's 2 year limited warranty.",
                Id: 17,
                IsActive: true,
                IsVisible: true,
                KeyWords: 'product,sample',
                LinkId:
                  'black-decker-20v-max-cordless-drill-driver-with-30-piece-acessories-ld120va',
                ListStoreId: [1],
                LomadeeCampaignCode: '',
                MetaTagDescription:
                  "The Black and Decker LD120-VoltA 20-Volt Max Lithium Drill/Driver with 30 Accessories come with the Black and Decker 20-volt max Lithium Ion Battery. These batteries are always ready, holding a charge up to 18 months. This drill provides an extra level of control with a 24 position clutch that helps to prevent stripping and overdriving screws. It has a soft grip handle that provides added comfort during use and a light weight to prevent user fatigue. This drill is ideal for drilling and screwdriving through wood, metal, and plastic. The LD120-VoltA set includes: LD120 20-Volt MAX Lithium Drill/Driver, (1) LB20 20-Volt MAX Lithium Ion Battery, (1) LCS20 Charger, (6) Brad Point Drill Bits, (10) 1-Inch Screwdriving Bits, (9) 2-Inch Screwdriving Bits, (4) Nut Drivers, (1) Magnetic Bit Tip Holder and is backed by Black and Decker's 2 year limited warranty.",
                Name: 'BLACK+DECKER 20V MAX Cordless Drill / Driver with 30-Piece Accessories (LD120VA)',
                RefId: '880010',
                ReleaseDate: '2020-01-01T00:00:00',
                ShowWithoutStock: true,
                SupplierId: 1,
                TaxCode: '',
                Title:
                  'BLACK+DECKER 20V MAX Cordless Drill / Driver with 30-Piece Accessories (LD120VA)',
              },
              schema: resolver(
                type({
                  'AdWordsRemarketingCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'BrandId?': type('number.integer').describe('ID of the product Brand.'),
                  'CategoryId?': type('number.integer').describe('ID of product Category.'),
                  'DepartmentId?': type('number.integer').describe('ID of product department.'),
                  'Description?': type('string').describe('Product Description, HTML is allowed.'),
                  'DescriptionShort?': type('string').describe('Product Short Description.'),
                  'Id?': type('number.integer').describe('ID of the Product.'),
                  'IsActive?': type('boolean').describe('If the product is Active.'),
                  'IsVisible?': type('boolean').describe(
                    'If the product are visible in search and list pages.',
                  ),
                  'KeyWords?': type('string').describe(
                    'Alternatives Keywords to improve the product findability.',
                  ),
                  'LinkId?': type('string').describe('Category URL.'),
                  'ListStoreId?': type(type('number.integer').describe('Trade policy ID.'))
                    .array()
                    .describe(
                      'Array with the ID of all the trade policies that are related to the product.',
                    ),
                  'LomadeeCampaignCode?': type('string').describe(
                    'This is a legacy field. Do not take this information into consideration.',
                  ),
                  'MetaTagDescription?': type('string').describe(
                    'Meta Description for the Product page.',
                  ),
                  'Name?': type('string').describe('Name of the Product.'),
                  'RefId?': type('string').describe('Product Reference ID.'),
                  'ReleaseDate?': type('string').describe(
                    'Product Release Date, for list ordering and product cluster highlight.',
                  ),
                  'ShowWithoutStock?': type('boolean').describe(
                    'If the product can be visible without stock.',
                  ),
                  'SupplierId?': type('number.integer').describe('Product Supplier ID.'),
                  'TaxCode?': type('string').describe('SKU Tax Code.'),
                  'Title?': type('string').describe(
                    "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product by RefId',
      tags: ['Product'],
    }),
    validator('param', type({ refId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/products/:productId/specification',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves all specifications of a product by the product\'s ID.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Value": [\r\n            "Iron",\r\n            "Plastic"\r\n        ],\r\n        "Id": 30,\r\n        "Name": "Material"\r\n    }\r\n]\r\n```',
      operationId: 'GetProductSpecification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(GetorUpdateProductSpecificationSchema).array()),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { schema: { example: 'no-cache', type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '102', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Mon, 22 Jan 2018 23:18:18 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/10.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            no: { content: { 'text/plain': { example: 'CELOCOUTO', schema: { type: 'string' } } } },
            p3p: {
              content: {
                'text/plain': {
                  example: 'policyref="/w3c/p3p.xml",CP="ADMa OUR NOR CNT NID DSP NOI COR"',
                  schema: { type: 'string' },
                },
              },
            },
            powered: { content: { 'text/plain': { example: 'vtex', schema: { type: 'string' } } } },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '7ec24c86-1dc8-4ec7-a4b7-79b06b53a742',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Get Product Specification by Product ID',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/products/:productId/specification',
    describeRoute({
      deprecated: false,
      description:
        'Updates the value of a product specification by the product\'s ID. The ID or name can be used to identify what product specification will be updated. Specification fields must be previously created in your Catalog.\r\n\r\n### Request body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Value": [\r\n            "Iron",\r\n            "Plastic"\r\n        ],\r\n        "Id": 30,\r\n        "Name": "Material"\r\n    }\r\n]\r\n```',
      operationId: 'UpdateProductSpecification',
      responses: { '200': { description: 'OK' } },
      summary: 'Update Product Specification by Product ID',
      tags: ['Product Specification'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', type(GetorUpdateProductSpecificationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list with details about the store\'s sales channels. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1,\r\n        "Name": "Loja Principal",\r\n        "IsActive": true,\r\n        "ProductClusterId": null,\r\n        "CountryCode": "BRA",\r\n        "CultureInfo": "pt-BR",\r\n        "TimeZone": "E. South America Standard Time",\r\n        "CurrencyCode": "BRL",\r\n        "CurrencySymbol": "R$",\r\n        "CurrencyLocale": 1046,\r\n        "CurrencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 1,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "Origin": null,\r\n        "Position": 2,\r\n        "ConditionRule": null,\r\n        "CurrencyDecimalDigits": 1\r\n    }\r\n]\r\n```',
      operationId: 'SalesChannelList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'ConditionRule?': type('string | null').describe(
                      'Defines what is the conditional rule to activate de Sales Channel.',
                    ),
                    'CountryCode?': type('string').describe(
                      'Country Code in ISO 3166-1 alfa-3 Standard.',
                    ),
                    'CultureInfo?': type('string').describe(
                      'Language Country code in LCIDstring Standard.',
                    ),
                    'CurrencyCode?': type('string').describe('Currency Code in ISO 4217 standard.'),
                    'CurrencyDecimalDigits?': type('number.integer').describe(
                      'Quantity of Currency Decimal Digits.',
                    ),
                    'CurrencyFormatInfo?': type({
                      'CurrencyDecimalDigits?': type('number.integer').describe(
                        'Quantity of Currency Decimal Digits.',
                      ),
                      'CurrencyDecimalSeparator?': type('string').describe(
                        'Defines which Currency Decimal Separator will be applied.',
                      ),
                      'CurrencyGroupSeparator?': type('string').describe(
                        'Defines which Currency Group Separator will be applied.',
                      ),
                      'CurrencyGroupSize?': type('number.integer').describe(
                        'Define how many characters will be grouped.',
                      ),
                      'StartsWithCurrencySymbol?': type('boolean').describe(
                        'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                      ),
                    }).describe('Object with currency format.'),
                    'CurrencyLocale?': type('number.integer').describe(
                      'Currency Locale Code in LCID standard.',
                    ),
                    'CurrencySymbol?': type('string').describe('Currency symbol.'),
                    'Id?': type('number.integer').describe('Sales Channel unique identifier.'),
                    'IsActive?': type('boolean').describe(
                      'Defines if the Sales Channel is active (`true`) or not (`false`).',
                    ),
                    'Name?': type('string').describe('Sales Channel name.'),
                    'Origin?': type('string | null').describe(
                      'Origin of products in the Sales Channel.',
                    ),
                    'Position?': type('number.integer | null').describe(
                      'Defines the position on index.',
                    ),
                    'ProductClusterId?': type('number.integer | null').describe(
                      'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
                    ),
                    'TimeZone?': type('string').describe('Name of Time Zone.'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Sales Channel List',
      tags: ['Sales Channel'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/seller',
    describeRoute({
      deprecated: false,
      description: 'Updates a seller.',
      operationId: 'UpdateSeller',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
                  'CNPJ?': type('string').describe('Company registration number.'),
                  'CSCIdentification?': type('string').describe('CSC identification.'),
                  'CatalogSystemEndpoint?': type('string').describe(
                    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
                  ),
                  'CategoryCommissionPercentage?': type('string').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'DeliveryPolicy?': type('string').describe(
                    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
                  ),
                  'Description?': type('string').describe(
                    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
                  ),
                  'Email?': type('string').describe(
                    'Email of the admin responsible for the seller.',
                  ),
                  'ExchangeReturnPolicy?': type('string').describe(
                    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
                  ),
                  'FreightCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'FulfillmentEndpoint?': type('string | null').describe(
                    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
                  ),
                  'FulfillmentSellerId?': type('number.integer | null').describe(
                    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
                  ),
                  'IsActive?': type('boolean').describe(
                    'If the selle is active (`true`) or not (`false`).',
                  ),
                  'IsBetterScope?': type('boolean').describe(
                    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
                  ),
                  'MerchantName?': type('string').describe(
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
                  ),
                  'Name?': type('string').describe(
                    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
                  ),
                  'Password?': type('string | null').describe('Seller password.'),
                  'ProductCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'SecutityPrivacyPolicy?': type('string').describe(
                    'Text describing the security policy previously agreed between the marketplace and the seller.',
                  ),
                  'SellerId?': type('string').describe(
                    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
                  ),
                  'SellerType?': type('number.integer').describe('Seller type.'),
                  'TrustPolicy?': type('string').describe(
                    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
                  ),
                  'UrlLogo?': type('string | null').describe('Seller URL logo.'),
                  'UseHybridPaymentOptions?': type('boolean').describe(
                    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
                  ),
                  'UserName?': type('string | null').describe('Seller username.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Seller',
      tags: ['Seller'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', UpdateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/seller',
    describeRoute({
      description: 'Creates a new seller.',
      operationId: 'CreateSeller',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
                  'CNPJ?': type('string').describe('Company registration number.'),
                  'CSCIdentification?': type('string').describe('CSC identification.'),
                  'CatalogSystemEndpoint?': type('string').describe(
                    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
                  ),
                  'CategoryCommissionPercentage?': type('string').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'DeliveryPolicy?': type('string').describe(
                    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
                  ),
                  'Description?': type('string').describe(
                    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
                  ),
                  'Email?': type('string').describe(
                    'Email of the admin responsible for the seller. ',
                  ),
                  'ExchangeReturnPolicy?': type('string').describe(
                    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
                  ),
                  'FreightCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'FulfillmentEndpoint?': type('string | null').describe(
                    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
                  ),
                  'FulfillmentSellerId?': type('number.integer | null').describe(
                    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
                  ),
                  'IsActive?': type('boolean').describe(
                    'If the selle is active (`true`) or not (`false`).',
                  ),
                  'IsBetterScope?': type('boolean').describe(
                    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
                  ),
                  'MerchantName?': type('string').describe(
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
                  ),
                  'Name?': type('string').describe(
                    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
                  ),
                  'Password?': type('string | null').describe('Seller password.'),
                  'ProductCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'SecutityPrivacyPolicy?': type('string').describe(
                    'Text describing the security policy previously agreed between the marketplace and the seller.',
                  ),
                  'SellerId?': type('string').describe(
                    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
                  ),
                  'SellerType?': type('number.integer').describe('Seller type.'),
                  'TrustPolicy?': type('string').describe(
                    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
                  ),
                  'UrlLogo?': type('string | null').describe('Seller URL logo.'),
                  'UseHybridPaymentOptions?': type('boolean').describe(
                    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
                  ),
                  'UserName?': type('string | null').describe('Seller username.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Seller',
      tags: ['Seller'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', CreateSellerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    describeRoute({
      deprecated: false,
      description: "Retrieves the seller's details by its ID.",
      operationId: 'SellerList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
                  'CNPJ?': type('string').describe('Company registration number.'),
                  'CSCIdentification?': type('string').describe('CSC identification.'),
                  'CatalogSystemEndpoint?': type('string').describe(
                    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
                  ),
                  'CategoryCommissionPercentage?': type('string').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'DeliveryPolicy?': type('string').describe(
                    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
                  ),
                  'Description?': type('string').describe(
                    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
                  ),
                  'Email?': type('string').describe(
                    'Email of the admin responsible for the seller.',
                  ),
                  'ExchangeReturnPolicy?': type('string').describe(
                    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
                  ),
                  'FreightCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'FulfillmentEndpoint?': type('string | null').describe(
                    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
                  ),
                  'FulfillmentSellerId?': type('number.integer | null').describe(
                    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
                  ),
                  'IsActive?': type('boolean').describe(
                    'If the selle is active (`true`) or not (`false`).',
                  ),
                  'IsBetterScope?': type('boolean').describe(
                    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
                  ),
                  'MerchantName?': type('string').describe(
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
                  ),
                  'Name?': type('string').describe(
                    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
                  ),
                  'Password?': type('string | null').describe('Seller password.'),
                  'ProductCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'SecutityPrivacyPolicy?': type('string').describe(
                    'Text describing the security policy previously agreed between the marketplace and the seller.',
                  ),
                  'SellerId?': type('string').describe(
                    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
                  ),
                  'SellerType?': type('number.integer').describe('Seller type.'),
                  'TrustPolicy?': type('string').describe(
                    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
                  ),
                  'UrlLogo?': type('string | null').describe('Seller URL logo.'),
                  'UseHybridPaymentOptions?': type('boolean').describe(
                    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
                  ),
                  'UserName?': type('string | null').describe('Seller username.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Seller List',
      tags: ['Seller'],
    }),
    validator(
      'query',
      type({
        'sc?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sellerType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isBetterScope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/seller/:sellerId',
    describeRoute({
      deprecated: false,
      description: "Retrieves the seller's details by its ID.",
      operationId: 'GetSellerbyId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
                  'CNPJ?': type('string').describe('Company registration number.'),
                  'CSCIdentification?': type('string').describe('CSC identification.'),
                  'CatalogSystemEndpoint?': type('string').describe(
                    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
                  ),
                  'CategoryCommissionPercentage?': type('string').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'DeliveryPolicy?': type('string').describe(
                    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
                  ),
                  'Description?': type('string').describe(
                    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
                  ),
                  'Email?': type('string').describe(
                    'Email of the admin responsible for the seller.',
                  ),
                  'ExchangeReturnPolicy?': type('string').describe(
                    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
                  ),
                  'FreightCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'FulfillmentEndpoint?': type('string | null').describe(
                    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
                  ),
                  'FulfillmentSellerId?': type('number.integer | null').describe(
                    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
                  ),
                  'IsActive?': type('boolean').describe(
                    'If the selle is active (`true`) or not (`false`).',
                  ),
                  'IsBetterScope?': type('boolean').describe(
                    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
                  ),
                  'MerchantName?': type('string').describe(
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
                  ),
                  'Name?': type('string').describe(
                    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
                  ),
                  'Password?': type('string | null').describe('Seller password.'),
                  'ProductCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'SecutityPrivacyPolicy?': type('string').describe(
                    'Text describing the security policy previously agreed between the marketplace and the seller.',
                  ),
                  'SellerId?': type('string').describe(
                    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
                  ),
                  'SellerType?': type('number.integer').describe('Seller type.'),
                  'TrustPolicy?': type('string').describe(
                    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
                  ),
                  'UrlLogo?': type('string').describe('Seller URL logo.'),
                  'UseHybridPaymentOptions?': type('boolean').describe(
                    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
                  ),
                  'UserName?': type('string | null').describe('Seller username.'),
                }).describe('Object with information of all sellers in the store.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Seller by ID',
      tags: ['Seller'],
    }),
    validator('param', type({ sellerId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sellers/:sellerId',
    describeRoute({
      deprecated: false,
      description: "Retrieves the seller's details by its ID.",
      operationId: 'GetSellersbyId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ArchiveId?': type('number.integer | null').describe('Seller archive ID.'),
                  'CNPJ?': type('string').describe('Company registration number.'),
                  'CSCIdentification?': type('string').describe('CSC identification.'),
                  'CatalogSystemEndpoint?': type('string').describe(
                    "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
                  ),
                  'CategoryCommissionPercentage?': type('string').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'DeliveryPolicy?': type('string').describe(
                    'Text describing the delivery policy previously agreed between the marketplace and the seller.',
                  ),
                  'Description?': type('string').describe(
                    'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
                  ),
                  'Email?': type('string | null').describe(
                    'Email of the admin responsible for the seller. ',
                  ),
                  'ExchangeReturnPolicy?': type('string').describe(
                    'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
                  ),
                  'FreightCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'FulfillmentEndpoint?': type('string | null').describe(
                    "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
                  ),
                  'FulfillmentSellerId?': type('number.integer | null').describe(
                    'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
                  ),
                  'IsActive?': type('boolean').describe(
                    'If the selle is active (`true`) or not (`false`).',
                  ),
                  'IsBetterScope?': type('boolean').describe(
                    'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
                  ),
                  'MerchantName?': type('string').describe(
                    'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
                  ),
                  'Name?': type('string | null').describe(
                    "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
                  ),
                  'Password?': type('string | null').describe('Seller password.'),
                  'ProductCommissionPercentage?': type('number').describe(
                    'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                  ),
                  'SecutityPrivacyPolicy?': type('string').describe(
                    'Text describing the security policy previously agreed between the marketplace and the seller.',
                  ),
                  'SellerId?': type('string').describe(
                    "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
                  ),
                  'SellerType?': type('number.integer').describe('Seller type.'),
                  'TrustPolicy?': type('string').describe(
                    "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
                  ),
                  'UrlLogo?': type('string').describe('Seller URL logo.'),
                  'UseHybridPaymentOptions?': type('boolean').describe(
                    'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
                  ),
                  'UserName?': type('string | null').describe('Seller username.'),
                }).describe('Object with information of all sellers in the store.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Seller by ID',
      tags: ['Seller'],
    }),
    validator('param', type({ sellerId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/sku/associateattachments',
    describeRoute({
      deprecated: false,
      description:
        'Associates attachments to an SKU based on a given SKU ID and attachment names.\n\rThis request removes existing SKU attachment associations and recreates the associations with the attachments being sent. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 1,\r\n    "AttachmentNames": [\r\n        "T-Shirt Customization"\r\n    ]\r\n}\r\n```',
      operationId: 'AssociateattachmentstoSKU',
      responses: { '200': { description: 'OK' } },
      summary: 'Associate attachments to an SKU',
      tags: ['SKU Attachment'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        AttachmentNames: type(type('string').describe('Attachment Name.'))
          .array()
          .describe(
            'Array with all the names of the attachments that you need to associate to the SKU.',
          ),
        SkuId: type('number.integer').describe('Unique identifier of the SKU.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    describeRoute({
      description:
        'Retrieves all the existing SKU complements with the same complement type ID of a specific SKU. \r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "ParentSkuId": 1,\r\n    "ComplementSkuIds": [\r\n        7\r\n    ],\r\n    "Type": "1"\r\n}\r\n```',
      operationId: 'GetSKUcomplementsbytype',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ComplementSkuIds: type(type('number.integer').describe('SKU Complement ID.'))
                    .array()
                    .describe('Array with SKU complements IDs.'),
                  ParentSkuId: type('number.integer').describe(
                    'ID of the Parent SKU, where the Complement is inserted.',
                  ),
                  Type: type('string').describe(
                    'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get SKU complements by type',
      tags: ['SKU Complement'],
    }),
    validator(
      'param',
      type({
        parentSkuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list with the SKUs related to a product by the product\'s ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "IsPersisted": true,\r\n        "IsRemoved": false,\r\n        "Id": 2000035,\r\n        "ProductId": 2000024,\r\n        "IsActive": true,\r\n        "Name": "33 - Preto",\r\n        "Height": 8,\r\n        "RealHeight": null,\r\n        "Width": 15,\r\n        "RealWidth": null,\r\n        "Length": 8,\r\n        "RealLength": null,\r\n        "WeightKg": 340,\r\n        "RealWeightKg": null,\r\n        "ModalId": 1,\r\n        "RefId": "",\r\n        "CubicWeight": 0.2,\r\n        "IsKit": false,\r\n        "IsDynamicKit": null,\r\n        "InternalNote": null,\r\n        "DateUpdated": "2015-11-06T19:10:00",\r\n        "RewardValue": 0.01,\r\n        "CommercialConditionId": 1,\r\n        "EstimatedDateArrival": "",\r\n        "FlagKitItensSellApart": false,\r\n        "ManufacturerCode": "",\r\n        "ReferenceStockKeepingUnitId": null,\r\n        "Position": 0,\r\n        "EditionSkuId": null,\r\n        "ApprovedAdminId": 123,\r\n        "EditionAdminId": 123,\r\n        "ActivateIfPossible": true,\r\n        "SupplierCode": null,\r\n        "MeasurementUnit": "un",\r\n        "UnitMultiplier": 2.0000,\r\n        "IsInventoried": null,\r\n        "IsTransported": null,\r\n        "IsGiftCardRecharge": null,\r\n        "ModalType": ""\r\n    }\r\n]\r\n```',
      operationId: 'SkulistbyProductId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SkulistbyProductIdSchema).array()) },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '535', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Mon, 07 Aug 2017 22:10:41 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx15', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.9', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.38.0', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-Edge': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'prtapi-v1.4.779-stable+579', schema: { type: 'string' } },
              },
            },
            no: {
              content: { 'text/plain': { example: '-LKUTNPH8G7F', schema: { type: 'string' } } },
            },
            p3p: {
              content: {
                'text/plain': {
                  example: 'policyref="/w3c/p3p.xml",CP="ADMa OUR NOR CNT NID DSP NOI COR"',
                  schema: { type: 'string' },
                },
              },
            },
            powered: { content: { 'text/plain': { example: 'vtex', schema: { type: 'string' } } } },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '316e0c8f-7aa1-41dc-859e-47ba1fcb4b0f',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Get SKU list by Product ID',
      tags: ['SKU'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves an SKU by its Alternate ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 310118450,\r\n    "ProductId": 2,\r\n    "NameComplete": "Caixa de Areia Azul Petmate sku test",\r\n    "ComplementName": "",\r\n    "ProductName": "Caixa de Areia Azul Petmate",\r\n    "ProductDescription": "",\r\n    "ProductRefId": "",\r\n    "TaxCode": "",\r\n    "SkuName": "sku test",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "https://lojadobreno.vteximg.com.br/arquivos/ids/155451-55-55/caixa-areia-azul-petmate.jpg?v=637139451191670000",\r\n    "DetailUrl": "/caixa-de-areia-azul-petmate/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000005",\r\n    "BrandName": "Petmate",\r\n    "IsBrandActive": true,\r\n    "Dimension": {\r\n        "cubicweight": 0.2083,\r\n        "height": 10.0000,\r\n        "length": 10.0000,\r\n        "weight": 10.0000,\r\n        "width": 10.0000\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 0.000,\r\n        "realHeight": 0.0,\r\n        "realLength": 0.0,\r\n        "realWeight": 0.0,\r\n        "realWidth": 0.0\r\n    },\r\n    "ManufacturerCode": "123",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "CategoriesFullPath": [\r\n        "/3/15/",\r\n        "/3/",\r\n        "/1/"\r\n    ],\r\n    "Attachments": [],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 310118450,\r\n            "SellerStockKeepingUnitId": "310118450",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0.0,\r\n            "ProductCommissionPercentage": 0.0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        3\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "https://lojadobreno.vteximg.com.br/arquivos/ids/155451/caixa-areia-azul-petmate.jpg?v=637139451191670000",\r\n            "ImageName": null,\r\n            "FileId": 155451\r\n        }\r\n    ],\r\n    "Videos": [],\r\n    "SkuSpecifications": [],\r\n    "ProductSpecifications": [],\r\n    "ProductClustersIds": "151,158",\r\n    "PositionsInClusters": {\r\n        "151": 1,\r\n        "158": 2\r\n    },\r\n    "ProductClusterNames": {\r\n        "151": "asdfghj",\r\n        "158": "Coleção halloween"\r\n    },\r\n    "ProductClusterHighlights": {\r\n        "151": "asdfghj"\r\n    },\r\n    "ProductCategoryIds": "/3/15/",\r\n    "IsDirectCategoryActive": true,\r\n    "ProductGlobalCategoryId": 5000,\r\n    "ProductCategories": {\r\n        "15": "Caixa de Areia",\r\n        "3": "Higiene",\r\n        "1": "Alimentação"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 0.0,\r\n    "AlternateIds": {\r\n        "RefId": "1"\r\n    },\r\n    "AlternateIdValues": [\r\n        "1"\r\n    ],\r\n    "EstimatedDateArrival": null,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 1.0000,\r\n    "InformationSource": null,\r\n    "ModalType": null,\r\n    "KeyWords": "",\r\n    "ReleaseDate": "2020-01-06T00:00:00Z",\r\n    "ProductIsVisible": true,\r\n    "ShowIfNotAvailable": true,\r\n    "IsProductActive": true,\r\n    "ProductFinalScore": 0\r\n}\r\n```',
      operationId: 'SkubyAlternateId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                AlternateIdValues: ['1'],
                AlternateIds: { RefId: '1' },
                Attachments: [],
                BrandId: '2000005',
                BrandName: 'Petmate',
                CSCIdentification: null,
                Categories: [],
                CategoriesFullPath: ['/3/15/', '/3/', '/1/'],
                Collections: [],
                CommercialConditionId: 1,
                ComplementName: '',
                DetailUrl: '/caixa-de-areia-azul-petmate/p',
                Dimension: { cubicweight: 0.2083, height: 10, length: 10, weight: 10, width: 10 },
                EstimatedDateArrival: null,
                Id: 310118450,
                ImageUrl:
                  'https://lojadobreno.vteximg.com.br/arquivos/ids/155451-55-55/caixa-areia-azul-petmate.jpg?v=637139451191670000',
                Images: [
                  {
                    FileId: 155451,
                    ImageName: null,
                    ImageUrl:
                      'https://lojadobreno.vteximg.com.br/arquivos/ids/155451/caixa-areia-azul-petmate.jpg?v=637139451191670000',
                  },
                ],
                InformationSource: null,
                IsActive: true,
                IsBrandActive: true,
                IsDirectCategoryActive: true,
                IsGiftCardRecharge: false,
                IsInventoried: true,
                IsKit: false,
                IsProductActive: true,
                IsTransported: true,
                KeyWords: '',
                KitItems: [],
                ManufacturerCode: '123',
                MeasurementUnit: 'un',
                ModalType: null,
                NameComplete: 'Caixa de Areia Azul Petmate sku test',
                PositionsInClusters: { '151': 1, '158': 2 },
                ProductCategories: { '1': 'Alimentação', '3': 'Higiene', '15': 'Caixa de Areia' },
                ProductCategoryIds: '/3/15/',
                ProductClusterHighlights: { '151': 'asdfghj' },
                ProductClusterNames: { '151': 'asdfghj', '158': 'Coleção halloween' },
                ProductClustersIds: '151,158',
                ProductDescription: '',
                ProductFinalScore: 0,
                ProductGlobalCategoryId: 5000,
                ProductId: 2,
                ProductIsVisible: true,
                ProductName: 'Caixa de Areia Azul Petmate',
                ProductRefId: '',
                ProductSpecifications: [],
                RealDimension: {
                  realCubicWeight: 0,
                  realHeight: 0,
                  realLength: 0,
                  realWeight: 0,
                  realWidth: 0,
                },
                ReleaseDate: '2020-01-06T00:00:00Z',
                RewardValue: 0,
                SalesChannels: [1, 3],
                Services: [],
                ShowIfNotAvailable: true,
                SkuName: 'sku test',
                SkuSellers: [
                  {
                    FreightCommissionPercentage: 0,
                    IsActive: true,
                    ProductCommissionPercentage: 0,
                    SellerId: '1',
                    SellerStockKeepingUnitId: '310118450',
                    StockKeepingUnitId: 310118450,
                  },
                ],
                SkuSpecifications: [],
                TaxCode: '',
                UnitMultiplier: 1,
                Videos: [],
              },
              schema: resolver(GetSKUAltIDSchema),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Thu, 16 Feb 2017 15:21:38 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'Transfer-Encoding': {
              content: { 'text/plain': { example: 'chunked', schema: { type: 'string' } } },
            },
            Vary: {
              content: {
                'text/plain': {
                  example: 'Accept-Encoding, Accept-Encoding',
                  schema: { type: 'string' },
                },
              },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx14', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.9', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.36.0-beta', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'beta', schema: { type: 'string' } } },
            },
            'X-Translate': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Translate-BackEnd': {
              content: {
                'text/plain': {
                  example:
                    'http%3A%2F%2Fbeta.janus-router-v2.vtexinternal.com.br%2Fapi%2Fcatalog_system%2Fpvt%2Fsku%2FstockkeepingunitbyalternateId%2F8781',
                  schema: { type: 'string' },
                },
              },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-Edge': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'prtapi-v1.4.691-beta.1+530', schema: { type: 'string' } },
              },
            },
            no: {
              content: { 'text/plain': { example: '-8NLU58HJKL2', schema: { type: 'string' } } },
            },
            p3p: {
              content: {
                'text/plain': {
                  example: 'policyref="/w3c/p3p.xml",CP="ADMa OUR NOR CNT NID DSP NOI COR"',
                  schema: { type: 'string' },
                },
              },
            },
            powered: { content: { 'text/plain': { example: 'vtex', schema: { type: 'string' } } } },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '3afef265-3349-4726-842c-638308243e05',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Get SKU by Alternate ID',
      tags: ['SKU'],
    }),
    validator(
      'param',
      type({
        alternateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves an SKU by its EAN ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2001773,\r\n    "ProductId": 2001426,\r\n    "NameComplete": "Tabela de Basquete",\r\n    "ProductName": "Tabela de Basquete",\r\n    "ProductDescription": "Tabela de Basquete",\r\n    "SkuName": "Tabela de Basquete",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg",\r\n    "DetailUrl": "/tabela-de-basquete/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000018",\r\n    "BrandName": "MARCA ARGOLO TESTE",\r\n    "Dimension": {\r\n        "cubicweight": 81.6833,\r\n        "height": 65,\r\n        "length": 58,\r\n        "weight": 10000,\r\n        "width": 130\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 274.1375,\r\n        "realHeight": 241,\r\n        "realLength": 65,\r\n        "realWeight": 9800,\r\n        "realWidth": 105\r\n    },\r\n    "ManufacturerCode": "",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "Attachments": [\r\n        {\r\n            "Id": 3,\r\n            "Name": "Mensagem",\r\n            "Keys": [\r\n                "nome;20",\r\n                "foto;40"\r\n            ],\r\n            "Fields": [\r\n                {\r\n                    "FieldName": "nome",\r\n                    "MaxCaracters": "20",\r\n                    "DomainValues": "Adalberto,Pedro,João"\r\n                },\r\n                {\r\n                    "FieldName": "foto",\r\n                    "MaxCaracters": "40",\r\n                    "DomainValues": null\r\n                }\r\n            ],\r\n            "IsActive": true,\r\n            "IsRequired": false\r\n        }\r\n    ],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 2001773,\r\n            "SellerStockKeepingUnitId": "2001773",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0,\r\n            "ProductCommissionPercentage": 0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        2,\r\n        3,\r\n        10\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168952\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168953\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168954\r\n        }\r\n    ],\r\n    "SkuSpecifications": [\r\n        {\r\n            "FieldId": 102,\r\n            "FieldName": "Cor",\r\n            "FieldValueIds": [\r\n                266\r\n            ],\r\n            "FieldValues": [\r\n                "Padrão"\r\n            ]\r\n        }\r\n    ],\r\n    "ProductSpecifications": [\r\n        {\r\n            "FieldId": 7,\r\n            "FieldName": "Faixa Etária",\r\n            "FieldValueIds": [\r\n                58,\r\n                56,\r\n                55,\r\n                52\r\n            ],\r\n            "FieldValues": [\r\n                "5 a 6 anos",\r\n                "7 a 8 anos",\r\n                "9 a 10 anos",\r\n                "Acima de 10 anos"\r\n            ]\r\n        },\r\n        {\r\n            "FieldId": 23,\r\n            "FieldName": "Fabricante",\r\n            "FieldValueIds": [],\r\n            "FieldValues": [\r\n                "Xalingo"\r\n            ]\r\n        }\r\n    ],\r\n    "ProductClustersIds": "176,187,192,194,211,217,235,242",\r\n    "ProductCategoryIds": "/59/",\r\n    "ProductGlobalCategoryId": null,\r\n    "ProductCategories": {\r\n        "59": "Brinquedos"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 100.0,\r\n    "AlternateIds": {\r\n        "Ean": "8781",\r\n        "RefId": "878181"\r\n    },\r\n    "AlternateIdValues": [\r\n        "8781",\r\n        "878181"\r\n    ],\r\n    "EstimatedDateArrival": "",\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "InformationSource": null,\r\n    "ModalType": ""\r\n}\r\n```',
      operationId: 'SkubyEAN',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                AlternateIdValues: ['8781', '878181'],
                AlternateIds: { Ean: '8781', RefId: '878181' },
                Attachments: [
                  {
                    Fields: [
                      {
                        DomainValues: 'Adalberto,Pedro,João',
                        FieldName: 'nome',
                        MaxCaracters: '20',
                      },
                      { DomainValues: null, FieldName: 'foto', MaxCaracters: '40' },
                    ],
                    Id: 3,
                    IsActive: true,
                    IsRequired: false,
                    Keys: ['nome;20', 'foto;40'],
                    Name: 'Mensagem',
                  },
                ],
                BrandId: '2000018',
                BrandName: 'MARCA ARGOLO TESTE',
                CSCIdentification: null,
                Categories: [],
                Collections: [],
                CommercialConditionId: 1,
                DetailUrl: '/tabela-de-basquete/p',
                Dimension: {
                  cubicweight: 81.6833,
                  height: 65,
                  length: 58,
                  weight: 10000,
                  width: 130,
                },
                EstimatedDateArrival: null,
                Id: 2001773,
                ImageUrl:
                  'http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg',
                Images: [
                  {
                    FileId: 168952,
                    ImageName: '',
                    ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
                  },
                  {
                    FileId: 168953,
                    ImageName: '',
                    ImageUrl:
                      'http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg',
                  },
                  {
                    FileId: 168954,
                    ImageName: '',
                    ImageUrl:
                      'http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg',
                  },
                ],
                InformationSource: null,
                IsActive: true,
                IsGiftCardRecharge: false,
                IsInventoried: true,
                IsKit: false,
                IsTransported: true,
                KitItems: [],
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: '',
                NameComplete: 'Tabela de Basquete',
                ProductCategories: { '59': 'Brinquedos' },
                ProductCategoryIds: '/59/',
                ProductClustersIds: '176,187,192,194,211,217,235,242',
                ProductDescription: 'Tabela de Basquete',
                ProductGlobalCategoryId: null,
                ProductId: 2001426,
                ProductName: 'Tabela de Basquete',
                ProductSpecifications: [
                  {
                    FieldId: 7,
                    FieldName: 'Faixa Etária',
                    FieldValueIds: [58, 56, 55, 52],
                    FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
                  },
                  {
                    FieldId: 23,
                    FieldName: 'Fabricante',
                    FieldValueIds: [],
                    FieldValues: ['Xalingo'],
                  },
                ],
                RealDimension: {
                  realCubicWeight: 274.1375,
                  realHeight: 241,
                  realLength: 65,
                  realWeight: 9800,
                  realWidth: 105,
                },
                RewardValue: 100,
                SalesChannels: [1, 2, 3, 10],
                Services: [],
                SkuName: 'Tabela de Basquete',
                SkuSellers: [
                  {
                    FreightCommissionPercentage: 0,
                    IsActive: true,
                    ProductCommissionPercentage: 0,
                    SellerId: '1',
                    SellerStockKeepingUnitId: '2001773',
                    StockKeepingUnitId: 2001773,
                  },
                ],
                SkuSpecifications: [
                  { FieldId: 102, FieldName: 'Cor', FieldValueIds: [266], FieldValues: ['Padrão'] },
                ],
                UnitMultiplier: 2,
              },
              schema: resolver(GetSKUAltIDSchema),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '1035', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Thu, 16 Feb 2017 15:19:46 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx10', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.9', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-Edge': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'prtapi-v1.4.683-stable+527', schema: { type: 'string' } },
              },
            },
            no: {
              content: { 'text/plain': { example: '-QTBJG9KGSVN', schema: { type: 'string' } } },
            },
            p3p: {
              content: {
                'text/plain': {
                  example: 'policyref="/w3c/p3p.xml",CP="ADMa OUR NOR CNT NID DSP NOI COR"',
                  schema: { type: 'string' },
                },
              },
            },
            powered: { content: { 'text/plain': { example: 'vtex', schema: { type: 'string' } } } },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '4d81466f-3a82-4fd0-93f7-d11f64545365',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Get SKU by EAN',
      tags: ['SKU EAN'],
    }),
    validator('param', type({ ean: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves context of an SKU.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2001773,\r\n    "ProductId": 2001426,\r\n    "NameComplete": "Tabela de Basquete",\r\n    "ComplementName": "",\r\n    "ProductName": "Tabela de Basquete",\r\n    "ProductDescription": "Tabela de Basquete",\r\n    "SkuName": "Tabela de Basquete",\r\n    "ProductRefId": "0987",\r\n    "TaxCode": "",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg",\r\n    "DetailUrl": "/tabela-de-basquete/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000018",\r\n    "BrandName": "MARCA ARGOLO TESTE",\r\n    "IsBrandActive": true,\r\n    "Dimension": {\r\n        "cubicweight": 81.6833,\r\n        "height": 65,\r\n        "length": 58,\r\n        "weight": 10000,\r\n        "width": 130\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 274.1375,\r\n        "realHeight": 241,\r\n        "realLength": 65,\r\n        "realWeight": 9800,\r\n        "realWidth": 105\r\n    },\r\n    "ManufacturerCode": "",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "CategoriesFullPath": [\r\n        "/1/10/",\r\n        "/1/",\r\n        "/20/"\r\n    ],\r\n    "Attachments": [\r\n        {\r\n            "Id": 3,\r\n            "Name": "Mensagem",\r\n            "Keys": [\r\n                "nome;20",\r\n                "foto;40"\r\n            ],\r\n            "Fields": [\r\n                {\r\n                    "FieldName": "nome",\r\n                    "MaxCaracters": "20",\r\n                    "DomainValues": "Adalberto,Pedro,João"\r\n                },\r\n                {\r\n                    "FieldName": "foto",\r\n                    "MaxCaracters": "40",\r\n                    "DomainValues": null\r\n                }\r\n            ],\r\n            "IsActive": true,\r\n            "IsRequired": false\r\n        }\r\n    ],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 2001773,\r\n            "SellerStockKeepingUnitId": "2001773",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0,\r\n            "ProductCommissionPercentage": 0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        2,\r\n        3,\r\n        10\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168952\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168953\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168954\r\n        }\r\n    ],\r\n    "Videos": [\r\n        "www.google.com"\r\n    ],\r\n    "SkuSpecifications": [\r\n        {\r\n            "FieldId": 102,\r\n            "FieldName": "Cor",\r\n            "FieldValueIds": [\r\n                266\r\n            ],\r\n            "FieldValues": [\r\n                "Padrão"\r\n            ],\r\n            "IsFilter": false,\r\n            "FieldGroupId": 11,\r\n            "FieldGroupName": "Especificações"\r\n        }\r\n    ],\r\n    "ProductSpecifications": [\r\n        {\r\n            "FieldId": 7,\r\n            "FieldName": "Faixa Etária",\r\n            "FieldValueIds": [\r\n                58,\r\n                56,\r\n                55,\r\n                52\r\n            ],\r\n            "FieldValues": [\r\n                "5 a 6 anos",\r\n                "7 a 8 anos",\r\n                "9 a 10 anos",\r\n                "Acima de 10 anos"\r\n            ],\r\n            "IsFilter": true,\r\n            "FieldGroupId": 17,\r\n            "FieldGroupName": "NewGroupName 2"\r\n        },\r\n        {\r\n            "FieldId": 23,\r\n            "FieldName": "Fabricante",\r\n            "FieldValueIds": [],\r\n            "FieldValues": [\r\n                "Xalingo"\r\n            ],\r\n            "IsFilter": false,\r\n            "FieldGroupId": 17,\r\n            "FieldGroupName": "NewGroupName 2"\r\n        }\r\n    ],\r\n    "ProductClustersIds": "176,187,192,194,211,217,235,242",\r\n    "PositionsInClusters": {\r\n        "151": 3,\r\n        "152": 0,\r\n        "158": 1\r\n    },\r\n    "ProductClusterNames": {\r\n        "151": "asdfghj",\r\n        "152": "George",\r\n        "158": "Coleção halloween"\r\n    },\r\n    "ProductClusterHighlights": {\r\n        "151": "asdfghj",\r\n        "152": "George"\r\n    },\r\n    "ProductCategoryIds": "/59/",\r\n    "IsDirectCategoryActive": false,\r\n    "ProductGlobalCategoryId": null,\r\n    "ProductCategories": {\r\n        "59": "Brinquedos"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 100.0,\r\n    "AlternateIds": {\r\n        "Ean": "8781",\r\n        "RefId": "878181"\r\n    },\r\n    "AlternateIdValues": [\r\n        "8781",\r\n        "878181"\r\n    ],\r\n    "EstimatedDateArrival": "",\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "InformationSource": "Indexer",\r\n    "ModalType": "",\r\n    "KeyWords": "basquete, tabela",\r\n    "ReleaseDate": "2020-01-06T00:00:00",\r\n    "ProductIsVisible": true,\r\n    "ShowIfNotAvailable": true,\r\n    "IsProductActive": true,\r\n    "ProductFinalScore": 0\r\n}\r\n```',
      operationId: 'SkuContext',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                AlternateIdValues: ['8781', '878181'],
                AlternateIds: { Ean: '8781', RefId: '878181' },
                Attachments: [
                  {
                    Fields: [
                      {
                        DomainValues: 'Adalberto,Pedro,João',
                        FieldName: 'nome',
                        MaxCaracters: '20',
                      },
                      { DomainValues: null, FieldName: 'foto', MaxCaracters: '40' },
                    ],
                    Id: 3,
                    IsActive: true,
                    IsRequired: false,
                    Keys: ['nome;20', 'foto;40'],
                    Name: 'Mensagem',
                  },
                ],
                BrandId: '2000018',
                BrandName: 'MARCA ARGOLO TESTE',
                CSCIdentification: null,
                Categories: [],
                CategoriesFullPath: ['/1/10/', '/1/', '/20/'],
                Collections: [],
                CommercialConditionId: 1,
                ComplementName: '',
                DetailUrl: '/tabela-de-basquete/p',
                Dimension: {
                  cubicweight: 81.6833,
                  height: 65,
                  length: 58,
                  weight: 10000,
                  width: 130,
                },
                EstimatedDateArrival: null,
                Id: 2001773,
                ImageUrl:
                  'http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg',
                Images: [
                  {
                    FileId: 168952,
                    ImageName: '',
                    ImageUrl: 'http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg',
                  },
                  {
                    FileId: 168953,
                    ImageName: '',
                    ImageUrl:
                      'http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg',
                  },
                  {
                    FileId: 168954,
                    ImageName: '',
                    ImageUrl:
                      'http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg',
                  },
                ],
                InformationSource: 'Indexer',
                IsActive: true,
                IsBrandActive: true,
                IsDirectCategoryActive: false,
                IsGiftCardRecharge: false,
                IsInventoried: true,
                IsKit: false,
                IsProductActive: true,
                IsTransported: true,
                KeyWords: 'basquete, tabela',
                KitItems: [],
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalType: null,
                NameComplete: 'Tabela de Basquete',
                PositionsInClusters: { '151': 3, '152': 0, '158': 1 },
                ProductCategories: { '59': 'Brinquedos' },
                ProductCategoryIds: '/59/',
                ProductClusterHighlights: { '151': 'asdfghj', '152': 'George' },
                ProductClusterNames: {
                  '151': 'asdfghj',
                  '152': 'George',
                  '158': 'Coleção halloween',
                },
                ProductClustersIds: '176,187,192,194,211,217,235,242',
                ProductDescription: 'Tabela de Basquete',
                ProductFinalScore: 0,
                ProductGlobalCategoryId: null,
                ProductId: 2001426,
                ProductIsVisible: true,
                ProductName: 'Tabela de Basquete',
                ProductRefId: '0987',
                ProductSpecifications: [
                  {
                    FieldGroupId: 17,
                    FieldGroupName: 'NewGroupName 2',
                    FieldId: 7,
                    FieldName: 'Faixa Etária',
                    FieldValueIds: [58, 56, 55, 52],
                    FieldValues: ['5 a 6 anos', '7 a 8 anos', '9 a 10 anos', 'Acima de 10 anos'],
                    IsFilter: true,
                  },
                  {
                    FieldGroupId: 17,
                    FieldGroupName: 'NewGroupName 2',
                    FieldId: 23,
                    FieldName: 'Fabricante',
                    FieldValueIds: [],
                    FieldValues: ['Xalingo'],
                    IsFilter: false,
                  },
                ],
                RealDimension: {
                  realCubicWeight: 274.1375,
                  realHeight: 241,
                  realLength: 65,
                  realWeight: 9800,
                  realWidth: 105,
                },
                ReleaseDate: '2020-01-06T00:00:00',
                RewardValue: 100,
                SalesChannels: [1, 2, 3, 10],
                Services: [],
                ShowIfNotAvailable: true,
                SkuName: 'Tabela de Basquete',
                SkuSellers: [
                  {
                    FreightCommissionPercentage: 0,
                    IsActive: true,
                    ProductCommissionPercentage: 0,
                    SellerId: '1',
                    SellerStockKeepingUnitId: '2001773',
                    StockKeepingUnitId: 2001773,
                  },
                ],
                SkuSpecifications: [
                  {
                    FieldGroupId: 11,
                    FieldGroupName: 'Especificações',
                    FieldId: 102,
                    FieldName: 'Cor',
                    FieldValueIds: [266],
                    FieldValues: ['Padrão'],
                    IsFilter: false,
                  },
                ],
                TaxCode: '',
                UnitMultiplier: 2,
                Videos: ['www.google.com'],
              },
              schema: resolver(GetSKUandContextSchema),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '1044', schema: { type: 'string' } } },
            },
            'Content-Type': {
              content: {
                'text/plain': {
                  example: 'application/json; charset=utf-8',
                  schema: { type: 'string' },
                },
              },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Mon, 13 Feb 2017 15:15:02 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            'Last-Modified': {
              content: {
                'text/plain': {
                  example: 'Mon, 06 Feb 2017 14:32:02 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-Powered-By-VTEX-Cache': {
              content: { 'text/plain': { example: '2.3.0', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Backend-Connect-Time': {
              content: { 'text/plain': { example: '0.004', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Backend-Header-Time': {
              content: { 'text/plain': { example: '0.416', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Server': {
              content: { 'text/plain': { example: 'apicache12', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Time': {
              content: { 'text/plain': { example: '0.415', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'catalogapi-v3.0.45.54', schema: { type: 'string' } },
              },
            },
          },
        },
      },
      summary: 'Get SKU and context',
      tags: ['SKU'],
    }),
    validator(
      'param',
      type({
        skuId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves an SKU ID by the SKU\'s Reference ID. \r\n\r\n### Response body example\r\n\r\n```json\r\n"310118450"\r\n```',
      operationId: 'SkuIdbyRefId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string').describe('SKU ID.')) } },
          description: 'OK',
        },
      },
      summary: 'Get SKU ID by Reference ID',
      tags: ['SKU'],
    }),
    validator('param', type({ refId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves the IDs of all SKUs in your store. Presents the results with page size and pagination.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n  1,\r\n  2,\r\n  3,\r\n  4,\r\n  5,\r\n  6,\r\n  7,\r\n  8,\r\n  9,\r\n  10\r\n]\r\n```",
      operationId: 'ListallSKUIDs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
                    'SKU ID.',
                  ),
                )
                  .array()
                  .describe('Array composed by SKU IDs, in the search context.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all SKU IDs',
      tags: ['SKU'],
    }),
    validator(
      'query',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pagesize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    describeRoute({
      description:
        'Retrieves a list of SKU IDs of a Trade Policy. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    405380,\r\n    405381,\r\n    405382,\r\n    405383,\r\n    405384,\r\n    405385,\r\n    405386,\r\n    405387,\r\n    405388,\r\n    405389,\r\n    405390,\r\n    405391,\r\n    405392,\r\n    405393,\r\n    405394,\r\n    405395,\r\n    405396,\r\n    405397,\r\n    405398,\r\n    405399,\r\n    405400,\r\n    405556\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                405380, 405381, 405382, 405383, 405384, 405385, 405386, 405387, 405388, 405389,
                405390, 405391, 405392, 405393, 405394, 405395, 405396, 405397, 405398, 405399,
                405400, 405556,
              ],
              schema: resolver(
                type('number.integer[]').describe('List of SKU IDs of the Trade Policy.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all SKUs of a Trade Policy',
      tags: ['Trade Policy'],
    }),
    validator(
      'query',
      type({
        sc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'onlyAssigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nThe seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThere are two information expected by the marketplace in this request: the `sellerId`, which identifies the seller, and the `sellerSkuId`, which identifies the binding of the seller with the SKU.\n\nBoth information are passed through the request URL. The body of the request should be empty.',
      responses: { '204': { description: 'No Content' } },
      summary: 'Change Notification with Seller ID and Seller SKU ID',
      tags: ['SKU Seller'],
    }),
    validator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
    describeRoute({
      deprecated: false,
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nThe seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThe body of the request should be empty.\r\n## Example\r\n\r\nLet\'s say your seller has the ID `123` in the marketplace and you want to inform the marketplace that has been a change in the SKU with ID `700`.\r\n\r\nIn this case, you would have to replace the `sellerId` parameter with the value `123` and the `skuId` parameter with the value `700`. The URL of the request would be the following.\r\n\r\n```\r\nhttps://{{accountName}}.vtexcommercestable.com.br/api/catalog_system/pvt/skuseller/changenotification/123/700\r\n```\r\n\r\n## Response codes\r\n\r\nThe following response codes are possible for this request.\r\n\r\n* 404: the SKU was not found in the marketplace. The body of the response, in this case, should follow this format: "Seller StockKeepingUnit `{{skuId}}` not found for this seller id `{{sellerId}}`". This means that the seller can now proceed with sending an offer to the marketplace in order to suggest that this SKU is sold there.\r\n* 200: the SKU whose ID was informed in the URL already exists in the marketplace and was found. The marketplace can now proceed with a fulfillment simulation in order to get updated information about this SKU\'s inventory and price.\r\n* 429 - Failure due to too many requests.\r\n* 403 - Failure in the authentication.',
      operationId: 'ChangeNotification',
      responses: {
        '200': { description: 'OK' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'text/plain': {
              example:
                'Seller StockKeepingUnit `{{skuId}}` not found for this seller id `{{sellerId}}`',
              schema: resolver(type('string')),
            },
          },
          description: 'Not found',
        },
        '429': { description: 'Too many requests' },
      },
      summary: 'Change Notification with SKU ID',
      tags: ['SKU Seller'],
    }),
    validator('param', type({ skuId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        " > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nRemove a seller's SKU binding, given the seller ID and the SKU ID in the seller's store.",
      operationId: 'DeleteSKUsellerassociation',
      responses: { '200': { description: 'OK' } },
      summary: "Remove a seller's SKU binding",
      tags: ['SKU Seller'],
    }),
    validator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nRetrieves the details of a seller\'s SKU given a seller ID and the SKU ID in the seller\'s store. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "IsPersisted": true,\r\n    "IsRemoved": false,\r\n    "SkuSellerId": 799,\r\n    "SellerId": "myseller",\r\n    "StockKeepingUnitId": 50,\r\n    "SellerStockKeepingUnitId": "502",\r\n    "IsActive": true,\r\n    "UpdateDate": "2018-10-11T04:52:42.1",\r\n    "RequestedUpdateDate": null\r\n}\r\n```',
      operationId: 'GetSKUseller',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
                  IsPersisted: type('boolean').describe('Defines if the seller is persisted.'),
                  IsRemoved: type('boolean').describe('Defines if the seller is removed.'),
                  RequestedUpdateDate: type('string | null').describe(
                    'Date when an SKU binding update was requested for the last time, in UTC format.',
                  ),
                  SellerId: type('string').describe(
                    'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                  ),
                  SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
                  SkuSellerId: type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe("SKU ID in the seller's store."),
                  StockKeepingUnitId: type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('SKU ID in the VTEX marketplace.'),
                  UpdateDate: type('string').describe(
                    'Date when the SKU binding was updated for the last time, in UTC format.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get details of a seller's SKU",
      tags: ['SKU Seller'],
    }),
    validator('param', type({ sellerId: 'string', sellerSkuId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/field',
    describeRoute({
      deprecated: false,
      description:
        'Updates a specification field in a category. \r\n>⚠️ This is a legacy endpoint. We recommend using [Update Specification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-put-specification) instead.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 89,\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "Description": "Composition of the product.",\r\n    "IsStockKeepingUnit": false,\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": true,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": false,\r\n    "DefaultValue": "Cotton",\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n89\r\n```',
      operationId: 'SpecificationsInsertFieldUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 89,
              schema: resolver(type('number.integer').describe('Specification field ID.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Specification Field',
      tags: ['Specification Field'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SpecificationsInsertFieldUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
    describeRoute({
      deprecated: false,
      description:
        'Creates a specification field in a category. \r\n>⚠️ This is a legacy endpoint. We recommend using [Create Specification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-post-specification) instead.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "FieldId": 88,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "FieldValueId": 1,\r\n    "IsStockKeepingUnit": false,\r\n    "Description": "Composition of the product.",\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": false,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": true,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": null,\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n89\r\n```',
      operationId: 'SpecificationsInsertField',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 89,
              schema: resolver(type('number.integer').describe('Specification field ID.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Specification Field',
      tags: ['Specification Field'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SpecificationsInsertFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
    describeRoute({
      deprecated: false,
      description:
        'Updates a specification field value by the specification field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Update Specification Field Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-put-specification-value-id) instead.\r\n\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 1,\r\n    "FieldValueId": 143,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```\r\n\r\n## Response body example (200 OK)\r\n\r\n```json\r\n"Field Value Updated"\r\n```',
      operationId: 'SpecificationsUpdateFieldValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 'Field Value Updated',
              schema: resolver(type('string').describe('Status of the request.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update Specification Field Value',
      tags: ['Specification Field Value'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SpecificationsUpdateFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
    describeRoute({
      deprecated: false,
      description:
        'Creates a specification field value by the specification field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Create Specification Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-post-specification-value) instead.\r\n\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
      operationId: 'SpecificationsInsertFieldValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                FieldId: 34,
                FieldValueId: 143,
                IsActive: true,
                Name: 'Cotton',
                Position: 100,
                Text: 'Cotton fibers',
              },
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe('Specification Field ID.'),
                  'FieldValueId?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
                  ),
                  'Name?': type('string').describe('Specification Field Value Name.'),
                  'Position?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value Position.'),
                  'Text?': type('string').describe('Specification Field Value Description.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Specification Field Value',
      tags: ['Specification Field Value'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SpecificationsInsertFieldValueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves details from a specification field\'s value by this value\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Get Specification Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-specification-value-id) instead.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "TesteInsert",\r\n    "Text": "Value Description",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
      operationId: 'SpecificationsGetFieldValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                FieldId: 34,
                FieldValueId: 143,
                IsActive: true,
                Name: 'Cotton',
                Position: 100,
                Text: 'Cotton fibers',
              },
              schema: resolver(
                type({
                  'FieldId?': type('number.integer').describe('Specification Field ID.'),
                  'FieldValueId?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value ID.'),
                  'IsActive?': type('boolean').describe(
                    'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
                  ),
                  'Name?': type('string').describe('Specification Field Value Name.'),
                  'Position?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Specification Field Value Position.'),
                  'Text?': type('string').describe('Specification Field Value Description.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Specification Field Value',
      tags: ['Specification Field Value'],
    }),
    validator('param', type({ fieldValueId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a list of specification groups by the category ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n      "CategoryId": 1,\r\n      "Id": 5,\r\n      "Name": "Materials",\r\n      "Position": 2\r\n    },\r\n    {\r\n      "CategoryId": 1,\r\n      "Id": 6,\r\n      "Name": "Sizes",\r\n      "Position": 3\r\n    }\r\n  ]\r\n```',
      operationId: 'SpecificationsGroupListbyCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { CategoryId: 1, Id: 5, Name: 'Materials', Position: 2 },
                { CategoryId: 1, Id: 6, Name: 'Sizes', Position: 3 },
              ],
              schema: resolver(type(SpecificationsGroupSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Specification Group by Category',
      tags: ['Specification Group'],
    }),
    validator('param', type({ categoryId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
