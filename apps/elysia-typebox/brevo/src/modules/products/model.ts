import { t, type UnwrapSchema } from 'elysia'
import { GetProductDetailsSchema } from '../../components/schemas'

export const ProductsModel = {
  getProductsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    ids: t.Optional(t.Array(t.String())),
    search: t.Optional(t.String()),
    name: t.Optional(t.String()),
    'price[lte]': t.Optional(t.Number()),
    'price[gte]': t.Optional(t.Number()),
    'price[lt]': t.Optional(t.Number()),
    'price[gt]': t.Optional(t.Number()),
    'price[eq]': t.Optional(t.Number()),
    'price[ne]': t.Optional(t.Number()),
    'alternativePrice[lte]': t.Optional(t.Number()),
    'alternativePrice[gte]': t.Optional(t.Number()),
    'alternativePrice[lt]': t.Optional(t.Number()),
    'alternativePrice[gt]': t.Optional(t.Number()),
    'alternativePrice[eq]': t.Optional(t.Number()),
    'alternativePrice[ne]': t.Optional(t.Number()),
    categories: t.Optional(t.Array(t.String())),
    modifiedSince: t.Optional(t.String()),
    createdSince: t.Optional(t.String()),
    sortByField: t.Optional(
      t.UnionEnum(['created_at', 'name', 'price', 'id'], { default: undefined }),
    ),
    isDeleted: t.Optional(t.String()),
  }),
  getProductsResponse200: t.Object({
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 17655,
      description: 'Number of products',
    }),
    products: t.Array(GetProductDetailsSchema),
  }),
  getProductsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createUpdateProductBody: t.Object({
    brand: t.Optional(
      t.String({ maxLength: 128, example: 'Adidas', description: 'Brand of the product' }),
    ),
    categories: t.Optional(t.Array(t.String(), { description: 'Category ID-s of the product' })),
    deletedAt: t.Optional(
      t.String({
        example: '2017-05-12T12:30:00Z',
        description:
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 3000,
        example: 'Shoes for sports',
        description: 'Description of the product',
      }),
    ),
    id: t.String({ example: 'P11', description: 'Product ID for which you requested the details' }),
    imageUrl: t.Optional(
      t.String({
        example: 'http://mydomain.com/product-absoulte-url/img.jpeg',
        description: 'Absolute URL to the cover image of the product',
      }),
    ),
    isDeleted: t.Optional(
      t.Boolean({ example: true, description: "product deleted from the shop's database" }),
    ),
    metaInfo: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
        example: { brand: 'addidas', description: 'Shoes for sports' },
        description:
          'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
      }),
    ),
    name: t.String({
      example: 'Iphone 11',
      description:
        '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
    }),
    parentId: t.Optional(t.String({ description: 'Parent product id of the product' })),
    price: t.Optional(t.Number({ format: 'float', description: 'Price of the product' })),
    alternativePrice: t.Optional(
      t.Number({ format: 'float', description: 'Alternative price of the product' }),
    ),
    sku: t.Optional(t.String({ description: 'Product identifier from the shop' })),
    stock: t.Optional(
      t.Number({
        example: 100,
        description: "Current stock value of the product from the shop's database",
      }),
    ),
    updateEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Facilitate to update the existing product in the same request (updateEnabled = true)',
        default: false,
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'http://mydomain.com/product/electronics/product1',
        description: 'URL to the product',
      }),
    ),
  }),
  createUpdateProductResponse201: t.Object({
    id: t.Optional(
      t.String({ example: 'P11', description: 'ID of the product when a new product is created' }),
    ),
  }),
  createUpdateProductResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createUpdateBatchProductsBody: t.Object({
    products: t.Array(
      t.Object({
        brand: t.Optional(
          t.String({ maxLength: 128, example: 'Adidas', description: 'Brand of the product' }),
        ),
        categories: t.Optional(
          t.Array(t.String(), { description: 'Category ID-s of the product' }),
        ),
        deletedAt: t.Optional(
          t.String({
            example: '2017-05-12T12:30:00Z',
            description:
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
          }),
        ),
        description: t.Optional(
          t.String({
            maxLength: 3000,
            example: 'Shoes for sports',
            description: 'Description of the product',
          }),
        ),
        id: t.String({
          example: 'P11',
          description: 'Product ID for which you requested the details',
        }),
        imageUrl: t.Optional(
          t.String({
            example: 'http://mydomain.com/product-absoulte-url/img.jpeg',
            description: 'Absolute URL to the cover image of the product',
          }),
        ),
        isDeleted: t.Optional(
          t.Boolean({ example: true, description: "product deleted from the shop's database" }),
        ),
        metaInfo: t.Optional(
          t.Record(t.String(), t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
            example: { brand: 'addidas', description: 'Shoes for sports' },
            description:
              'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
          }),
        ),
        name: t.String({
          example: 'Iphone 11',
          description:
            '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
        }),
        parentId: t.Optional(t.String({ description: 'Parent product id of the product' })),
        price: t.Optional(t.Number({ format: 'float', description: 'Price of the product' })),
        alternativePrice: t.Optional(
          t.Number({ format: 'float', description: 'Alternative price of the product' }),
        ),
        sku: t.Optional(t.String({ description: 'Product identifier from the shop' })),
        stock: t.Optional(
          t.Number({
            example: 100,
            description: "Current stock value of the product from the shop's database",
          }),
        ),
        url: t.Optional(
          t.String({
            example: 'http://mydomain.com/product/electronics/product1',
            description: 'URL to the product',
          }),
        ),
      }),
      { description: 'array of products objects' },
    ),
    updateEnabled: t.Optional(
      t.Boolean({
        description:
          'Facilitate to update the existing products in the same request (updateEnabled = true)',
      }),
    ),
  }),
  createUpdateBatchProductsResponse201: t.Object({
    createdCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 7,
        description: 'Number of the new created products',
      }),
    ),
    updatedCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5,
        description: 'Number of the existing products updated',
      }),
    ),
  }),
  createUpdateBatchProductsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getProductInfoParams: t.Object({ id: t.String() }),
  getProductInfoResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createProductAlertParams: t.Object({ id: t.String(), type: t.Literal('back_in_stock') }),
  createProductAlertBody: t.Object({
    contactIdentifiers: t.Optional(
      t.Object({
        email: t.Optional(
          t.String({
            format: 'email',
            example: 'elly@example.com',
            description: 'Email address of the contact',
          }),
        ),
        ext_id: t.Optional(
          t.String({ example: 'ExternalId', description: 'Contact ID in your system' }),
        ),
        sms: t.Optional(t.String({ example: '+91xxxxxxxxxx', description: 'Sms of the contact' })),
      }),
    ),
  }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
