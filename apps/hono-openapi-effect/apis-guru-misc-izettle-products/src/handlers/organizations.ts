import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BulkImportRequestSchema,
  CategoryResponseSchema,
  CreateCategoriesRequestSchema,
  CreateSlugRequestSchema,
  DiscountRequestSchema,
  DiscountResponseSchema,
  ErrorResponseSchema,
  FullProductUpdateRequestSchema,
  ImportResponseSchema,
  LibraryImagesResponseSchema,
  LibraryResponseSchema,
  ProductCountResponseSchema,
  ProductCreateRequestSchema,
  ProductResponseSchema,
  RenameCategoryRequestSchema,
  SlugResponseSchema,
  VariantOptionsResponseSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organizationUuid/categories/v2',
    describeRoute({
      operationId: 'getProductTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CategoryResponseSchema)),
            },
          },
          description: 'List of all categories',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve all categories',
      tags: ['categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    describeRoute({
      operationId: 'createCategories',
      responses: {
        '201': { description: 'Category created' },
        '400': { description: 'Category already exists' },
        '404': { description: 'Organization not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Create a new category',
      tags: ['categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateCategoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    describeRoute({
      operationId: 'deleteCategory',
      responses: {
        '204': { description: 'Category deleted' },
        '404': { description: 'Organization not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a category',
      tags: ['categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    describeRoute({
      operationId: 'renameCategory',
      responses: {
        '204': { description: 'Category renamed' },
        '400': { description: 'Category already exists' },
        '404': { description: 'Organization not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Rename a category',
      tags: ['categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RenameCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    describeRoute({
      operationId: 'getAllDiscounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DiscountResponseSchema))),
            },
          },
          description: 'List of all discounts',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve all discounts',
      tags: ['discounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    describeRoute({
      description:
        'Creates a single discount entity. The location of the newly created discount will be available in the successful response as a HttpHeaders.LOCATION header',
      operationId: 'createDiscount',
      responses: {
        '201': {
          description: 'Discount created',
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
            Location: {
              description: 'Location of newly created Discount',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request body',
        },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Create a discount',
      tags: ['discounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    describeRoute({
      description:
        'Get the full discount with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full discount is returned: otherwise a 304 not modified will be returned with an empty body.',
      operationId: 'getDiscount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscountResponseSchema)),
            },
          },
          description: 'Discount',
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
          },
        },
        '304': { description: 'Not modified' },
        '404': { description: 'Organization or Discount not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve a single discount',
      tags: ['discounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    describeRoute({
      description:
        'Updates a discount entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the discount is updated: otherwise a 412 precondition failed will be returned with an empty body.',
      operationId: 'updateDiscount',
      responses: {
        '204': {
          description: 'Discount updated',
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
            Location: {
              description: 'Location of updated Discount',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request body',
        },
        '412': { description: 'Precondition failed: ETag did not match the expected value' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update a single discount',
      tags: ['discounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    describeRoute({
      operationId: 'deleteDiscount',
      responses: {
        '204': { description: 'Discount deleted' },
        '404': { description: 'Organization or Discount not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a single discount ',
      tags: ['discounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/images',
    describeRoute({
      description:
        'Retrieves all library items images used by the organization, sorted by updated date',
      operationId: 'getAllImageUrls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LibraryImagesResponseSchema)),
            },
          },
          description: 'List of all image urls',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve all library item images',
      tags: ['images'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    describeRoute({
      operationId: 'getLatestImportStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportResponseSchema)),
            },
          },
          description: 'Import status',
        },
        '404': { description: 'Organization or import not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get status for latest import',
      tags: ['import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    describeRoute({
      operationId: 'getStatusByUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportResponseSchema)),
            },
          },
          description: 'Import status',
        },
        '404': { description: 'Organization or import not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get status for an import',
      tags: ['import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          importUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    describeRoute({
      operationId: 'importLibraryV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportResponseSchema)),
            },
          },
          description: 'Import status',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request body',
        },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Import library items',
      tags: ['import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BulkImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/library',
    describeRoute({
      description:
        'Will return the entire library for the authenticated user. If size of the library exceeds server preferences (normally 500) or the value of the optional limit parameter, the result will be paginated. Paginated responses return a Link header, indicating the next URI to fetch. The resulting header value will look something like:\n\n<https://products.izettle.com/organizations/self/library?limit=X&offset=Y>; rel="next"\n\nwhere limit is number of items in response, and offset is the current position in pagination. The rel-part in the header is the links relation to the data previously recieved. The idea is that as long as this header is present there are still items remaining to be fetched. When either the header is not present or it\'s value doesn\'t contain any "next" value, all items have been sent to the client.\n\nNote: The client should NOT try to extract query parameters from the URI, but rather use it as-is for the next request. Also, clients should be perpared that one Link header might contain multiple other IRIs that are not "next" (there will never be more than one "next" though). See more at:\n\n    IETF: https://tools.ietf.org/html/rfc5988\n    GitHub: https://developer.github.com/guides/traversing-with-pagination/\n\nIf eventLogUuid is provided, the response will only include events affecting the library since that event. Such responses are normally quite small and would be a preferred method for most fat clients after retrieving the initial full library.\n',
      operationId: 'getLibrary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LibraryResponseSchema)),
            },
          },
          description: 'List of library items',
          headers: {
            Link: {
              description:
                'If the response is paginated this header will contain the URI for the next page. See more at: https://tools.ietf.org/html/rfc5988',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '412': {
          description:
            'Invalid event log uuid. If the eventLogUuid query parameter was provided a 412 response indicates that the number of changes in the product exceeds the limit since that particular event (currently 500 changes). \nWhen this happens, the client should remove the eventLogUuid query parameters and try again.',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve the entire library',
      tags: ['library'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventLogUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          offset: Schema.optionalKey(Schema.String),
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products',
    describeRoute({
      operationId: 'getAllProductsInPos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductResponseSchema))),
            },
          },
          description: 'A list of products',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve all products visible in POS',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products',
    describeRoute({
      operationId: 'createProduct',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductResponseSchema)),
            },
          },
          description:
            "Product created. It will include the Product in the response only if 'returnEntity' is true",
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
            Location: {
              description: 'Location of newly created Product',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Create a new product',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnEntity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products',
    describeRoute({
      operationId: 'deleteProducts',
      responses: { '204': { description: 'Products deleted' } },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a list of products',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    describeRoute({
      description:
        'Creates a unique slug (identifier) for a product. The slug is used to create a product URL',
      operationId: 'createProductSlug',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SlugResponseSchema)) },
          },
          description: 'Product slug',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Create a product identifier',
      tags: ['products/online'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSlugRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    describeRoute({
      operationId: 'getAllOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(VariantOptionsResponseSchema)),
              ),
            },
          },
          description: 'List of Options',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve an aggregate of active Options in the library',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    describeRoute({
      operationId: 'getAllProductsV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductResponseSchema))),
            },
          },
          description: 'A list of products',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve all products visible in POS – v2',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    describeRoute({
      operationId: 'countAllProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProductCountResponseSchema))),
            },
          },
          description: 'Count of existing products',
        },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve the count of existing products',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    describeRoute({
      description:
        'Updates a product entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the product is updated: otherwise a 412 (precondition failed) will be returned with an empty body.',
      operationId: 'updateProduct',
      responses: {
        '204': {
          description: 'Product updated',
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
            Location: {
              description: 'Location of updated product',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request body',
        },
        '412': { description: 'Precondition failed: ETag did not match the expected value' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update a single product',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(FullProductUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    describeRoute({
      description:
        'Get the full product with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full product is returned, otherwise a 304 not modified will be returned with an empty body.',
      operationId: 'getProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductResponseSchema)),
            },
          },
          description: 'Product',
          headers: {
            ETag: { description: 'ETag value', schema: { type: 'string' }, style: 'simple' },
          },
        },
        '304': { description: 'Not modified' },
        '400': { description: 'Malformed ETag' },
        '404': { description: 'Organization or Product not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Retrieve a single product',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    describeRoute({
      operationId: 'deleteProduct',
      responses: {
        '204': { description: 'Product deleted' },
        '404': { description: 'Organization or Product not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a single product',
      tags: ['products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
