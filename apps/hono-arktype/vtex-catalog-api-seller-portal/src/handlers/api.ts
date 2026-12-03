import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    sValidator(
      'query',
      type({
        'q?': 'string',
        'from?': 'string',
        'to?': 'string',
        'orderBy?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/brands',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        isActive: type('boolean').describe(
          'The condition defines if the brand is active (`true`) or inactive (`false`).',
        ),
        name: type('string').describe('Brand Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator('param', type({ brandId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        id: type('string').describe('Brand unique identifier number.'),
        isActive: type('boolean').describe(
          'The condition defines if the brand is active (`true`) or inactive (`false`).',
        ),
        name: type('string').describe('Brand Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    sValidator(
      'query',
      type({
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/category-tree',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        roots: type(
          type({
            children: type(
              type({
                value: type({
                  id: type('string').describe('Children category unique identifier number.'),
                  isActive: type('boolean').describe(
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                  ),
                  name: type('string').describe('Children category Name.'),
                }).describe('Object with values of a children category.'),
              }),
            )
              .array()
              .describe('List of all children categories of the parent category.'),
            value: type({
              id: type('string').describe('Category unique identifier number.'),
              isActive: type('boolean').describe(
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              ),
              name: type('string').describe('Category Name.'),
            }).describe('Object with values of a category.'),
          }),
        )
          .array()
          .describe('List of all categories of the store.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        Name: type('string').describe('Category name.'),
        parentId: type('string').describe('Parent category unique identifier number.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    sValidator('param', type({ categoryId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/products',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        attributes: type(
          type({
            name: type('string').describe('Attribute name.'),
            value: type('string').describe('Attribute value.'),
          }),
        )
          .array()
          .describe(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
        brandId: type('string').describe("Product's Brand unique identifier number."),
        categoryIds: type('string[]').describe(
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
        ),
        'description?': type('string').describe(
          'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
        ),
        'externalId?': type('string').describe(
          'Product reference unique identifier number in the store.',
        ),
        images: type(
          type({
            'alt?': type('string').describe('Image alternative description.'),
            id: type('string').describe('Image ID.'),
            url: type('string').describe(
              'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            ),
          }),
        )
          .array()
          .describe('Information of the images of the product.'),
        name: type('string').describe(
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
        ),
        origin: type('string').describe(
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
        ),
        skus: type(
          type({
            dimensions: type({
              height: type('number').describe('SKU height.'),
              length: type('number').describe('SKU length.'),
              width: type('number').describe('SKU width.'),
            }).describe('SKU dimensions.'),
            'ean?': type('string').describe(
              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
            ),
            'externalId?': type('string').describe(
              "Unique reference code created to improve the store's organization. This is not a required field.",
            ),
            images: type('unknown[]').describe("SKU's images IDs."),
            isActive: type('boolean').describe(
              'If the SKU is active (`true`) or inactive (`false`).',
            ),
            'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
            name: type('string').describe(
              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            ),
            specs: type(
              type(
                type({
                  name: type('string').describe("SKU's specification name."),
                  value: type('string').describe("SKU's specification values."),
                }),
              ).array(),
            )
              .or('null')
              .describe(
                'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
              ),
            weight: type('number.integer').describe('SKU weight.'),
          }),
        )
          .array()
          .describe('SKUs of the product.'),
        slug: type('string').describe('Reference of the product in the URL of the store.'),
        specs: type(
          type({
            name: type('string').describe('Specification name.'),
            values: type('string[]').describe('Specification values.'),
          }),
        )
          .array()
          .describe('Specifications that will differentiate the possible product SKUs.'),
        status: type('string').describe(
          'Status of the product. Its values can be `active` or `inactive`.',
        ),
        'taxCode?': type('string | null').describe('Product tax code.'),
        'transportModal?': type('string | null').describe('Transport modal of the product.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    sValidator('param', type({ param: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        attributes: type(
          type({
            name: type('string').describe('Attribute name.'),
            value: type('string').describe('Attribute value.'),
          }),
        )
          .array()
          .describe(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
        brandId: type('string').describe("Product's Brand unique identifier number."),
        categoryIds: type('string[]').describe(
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
        ),
        'externalId?': type('string').describe(
          'Product reference unique identifier number in the store.',
        ),
        'id?': type('string').describe("Product's unique identifier number."),
        images: type(
          type({
            'alt?': type('string').describe('Image alternative description.'),
            id: type('string').describe('Image ID.'),
            url: type('string').describe(
              'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            ),
          }),
        )
          .array()
          .describe('Information of the images of the product.'),
        name: type('string').describe(
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
        ),
        origin: type('string').describe(
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
        ),
        skus: type(
          type({
            dimensions: type({
              height: type('number').describe('SKU height.'),
              length: type('number').describe('SKU length.'),
              width: type('number').describe('SKU width.'),
            }).describe('SKU dimensions.'),
            'ean?': type('string').describe(
              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
            ),
            'externalId?': type('string').describe(
              "Unique reference code created to improve the store's organization. This is not a required field.",
            ),
            'id?': type('string').describe(
              'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
            ),
            images: type('unknown[]').describe("SKU's images IDs."),
            isActive: type('boolean').describe(
              'Defines if the SKU is active (`true`) or inactive (`false`).',
            ),
            'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
            'name?': type('string').describe(
              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            ),
            specs: type(
              type(
                type({
                  name: type('string').describe("SKU's specification name."),
                  value: type('string').describe("SKU's specification values."),
                }),
              ).array(),
            )
              .or('null')
              .describe(
                'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
              ),
            weight: type('number.integer').describe('SKU weight.'),
          }),
        )
          .array()
          .describe('SKUs of the product.'),
        slug: type('string').describe('Reference of the product in the URL of the store.'),
        specs: type(
          type({
            name: type('string').describe('Specification name.'),
            values: type('string[]').describe('Specification values.'),
          }),
        )
          .array()
          .describe('Specifications that will differentiate the possible product SKUs.'),
        status: type('string').describe(
          'Status of the product. Its values can be `active` or `inactive`.',
        ),
        'taxCode?': type('string | null').describe('Product tax code.'),
        'transportModal?': type('string | null').describe('Transport modal of the product.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator('param', type({ productId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        description: type('string').describe('Product description.'),
        productId: type('string').describe("Product's unique identifier number."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    sValidator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'externalid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/ids',
    sValidator('query', type({ 'from?': 'string', 'to?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
