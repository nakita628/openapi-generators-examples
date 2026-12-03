import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCatalogSellerPortalBrandsHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'from?': 'string',
      'to?': 'string',
      'orderBy?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      _metadata: type({
        from: type('number.integer').describe('The first page of the interval of the brand list.'),
        orderBy: type('string').describe(
          'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
        ),
        to: type('number.integer').describe('The last page of the interval of the brand list.'),
        total: type('number.integer').describe('Total of brands on the list.'),
      }).describe('Information about the organization and exhibition of the brand list.'),
      data: type(
        type({
          createdAt: type('string').describe('Date when the brand was created.'),
          id: type('string').describe('Brand unique identifier number.'),
          isActive: type('boolean').describe(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          name: type('string').describe('Brand Name.'),
          updatedAt: type('string').describe('Last date when the brand was updated.'),
        }),
      )
        .array()
        .describe("List with information about the store's brands."),
    })['~standard'],
  },
})

export const postApiCatalogSellerPortalBrandsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      isActive: type('boolean').describe(
        'The condition defines if the brand is active (`true`) or inactive (`false`).',
      ),
      name: type('string').describe('Brand Name.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'createdAt?': type('string').describe('Date when the brand was created.'),
      'id?': type('string').describe('Brand unique identifier number.'),
      'isActive?': type('boolean').describe(
        'The condition defines if the brand is active (`true`) or inactive (`false`).',
      ),
      'name?': type('string').describe('Brand Name.'),
      'updatedAt?': type('string').describe('Last date when the brand was updated.'),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalBrandsBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'createdAt?': type('string').describe('Date when the brand was created.'),
      'id?': type('string').describe('Brand unique identifier number.'),
      'isActive?': type('boolean').describe(
        'The condition defines if the brand is active (`true`) or inactive (`false`).',
      ),
      'name?': type('string').describe('Brand Name.'),
      'updatedAt?': type('string').describe('Last date when the brand was updated.'),
    })['~standard'],
  },
})

export const putApiCatalogSellerPortalBrandsBrandIdHandler = defineHandler({
  param: { '~standard': type({ brandId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe('Brand unique identifier number.'),
      isActive: type('boolean').describe(
        'The condition defines if the brand is active (`true`) or inactive (`false`).',
      ),
      name: type('string').describe('Brand Name.'),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalCategoryTreeHandler = defineHandler({
  query: {
    '~standard': type({
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'createdAt?': type('string').describe('Date when the category tree was created.'),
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
      'updatedAt?': type('string').describe('Last date when the category tree was updated.'),
    })['~standard'],
  },
})

export const putApiCatalogSellerPortalCategoryTreeHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiCatalogSellerPortalCategoryTreeCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      Name: type('string').describe('Category name.'),
      parentId: type('string').describe('Parent category unique identifier number.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiCatalogSellerPortalProductsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      brandName: type('string').describe('Name of the Brand associated with the product.'),
      categoryIds: type('string[]').describe(
        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      ),
      categoryNames: type('string[]').describe(
        "Names of the product's categories, displayed in a path format.",
      ),
      createdAt: type('string').describe('Date when the product was created.'),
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
          id: type('string').describe('SKU unique identifier number.'),
          images: type('unknown[]').describe("SKU's images IDs."),
          isActive: type('boolean').describe(
            'If the SKU is active (`true`) or inactive (`false`).',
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
      updatedAt: type('string').describe('Last date when the product was updated.'),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalProductsParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      brandName: type('string').describe('Name of the Brand associated with the product.'),
      categoryIds: type('string[]').describe(
        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      ),
      categoryNames: type('string[]').describe(
        "Names of the product's categories, displayed in a path format.",
      ),
      createdAt: type('string').describe('Date when the product was created.'),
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
          id: type('string').describe('SKU unique identifier number.'),
          images: type('unknown[]').describe("SKU's images IDs."),
          isActive: type('boolean').describe(
            'If the SKU is active (`true`) or inactive (`false`).',
          ),
          'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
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
      'taxCode?': type('string').describe('Product tax code.'),
      'transportModal?': type('string').describe('Transport modal of the product.'),
      updatedAt: type('string').describe('Last date when the product was updated.'),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
      brandName: type('string').describe('Name of the Brand associated with the product.'),
      categoryIds: type('string[]').describe(
        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      ),
      categoryNames: type('string[]').describe(
        "Names of the product's categories, displayed in a path format.",
      ),
      createdAt: type('string').describe('Date when the product was created.'),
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
          id: type('string').describe('SKU unique identifier number.'),
          images: type('unknown[]').describe("SKU's images IDs."),
          isActive: type('boolean').describe(
            'If the SKU is active (`true`) or inactive (`false`).',
          ),
          'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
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
      updatedAt: type('string').describe('Last date when the product was updated.'),
    })['~standard'],
  },
})

export const putApiCatalogSellerPortalProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalProductsProductIdDescriptionHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      createdAt: type('string').describe('Date when the brand was created.'),
      productId: type('string').describe("Product's unique identifier number."),
      updatedAt: type('string').describe('Last date when the brand was updated.'),
    })['~standard'],
  },
})

export const putApiCatalogSellerPortalProductsProductIdDescriptionHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      description: type('string').describe('Product description.'),
      productId: type('string').describe("Product's unique identifier number."),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalSkusSearchHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_metadata?': type({
        'from?': type('number.integer').describe('The first page of the interval of the SKU list.'),
        'to?': type('number.integer').describe('The last page of the interval of the SKU list.'),
        'total?': type('number.integer').describe('Total of SKUs on the list.'),
      }).describe('Information about the organization and exhibition of the SKU list.'),
      'data?': type(
        type({
          'externalId?': type('string').describe(
            'Unique identifier number of the association of the SKU with a Franchise Account.',
          ),
          'id?': type('string').describe('SKU unique identifier number.'),
          'productId?': type('string').describe('Product unique identifier number.'),
        }),
      )
        .array()
        .describe('List with information about the SKU.'),
    })['~standard'],
  },
})

export const getApiCatalogSellerPortalSkusIdsHandler = defineHandler({
  query: { '~standard': type({ 'from?': 'string', 'to?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_metadata?': type({
        'from?': type('number.integer').describe('The first page of the interval of the SKU list.'),
        'to?': type('number.integer').describe('The last page of the interval of the SKU list.'),
        'total?': type('number.integer').describe('Total of SKUs on the list.'),
      }).describe('Information about the organization and exhibition of the SKU list.'),
      'data?': type(type('string').describe('SKU unique identifier number.'))
        .array()
        .describe('List with information about the SKU.'),
    })['~standard'],
  },
})
