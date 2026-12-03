import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['tshirt'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          orderBy: v.pipe(v.string(), v.metadata({ examples: ['status,asc;name,asc'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Zwilling'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/brands',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['863'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator(
      'param',
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['20'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Brand unique identifier number.'),
          v.metadata({ examples: ['20'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    sValidator(
      'query',
      v.partial(
        v.object({
          depth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/category-tree',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        roots: v.pipe(
          v.array(
            v.object({
              children: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      value: v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Children category unique identifier number.'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Children category Name.'),
                            v.metadata({ examples: ['Perfumes'] }),
                          ),
                        }),
                        v.description('Object with values of a children category.'),
                        v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                      ),
                    }),
                    v.metadata({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                  ),
                ),
                v.description('List of all children categories of the parent category.'),
                v.metadata({
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              ),
              value: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Category unique identifier number.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  isActive: v.pipe(
                    v.boolean(),
                    v.description(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Category Name.'),
                    v.metadata({ examples: ['sandboxintegracao'] }),
                  ),
                }),
                v.description('Object with values of a category.'),
                v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
              ),
            }),
          ),
          v.description('List of all categories of the store.'),
          v.metadata({
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description('Category name.'),
          v.metadata({ examples: ['Beauty'] }),
        ),
        parentId: v.pipe(
          v.string(),
          v.description('Parent category unique identifier number.'),
          v.metadata({ examples: ['567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    sValidator(
      'param',
      v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/products',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
            ),
            v.metadata({ examples: ['Descrição camiseta VTEX'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['VTEX Shirt'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                ),
                v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    sValidator(
      'param',
      v.object({ param: v.pipe(v.string(), v.metadata({ examples: ['external-id=189371'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['Camiseta VTEX 10'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  ),
                  v.metadata({ examples: ['182907'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('Defines if the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['71'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Product description.'),
          v.metadata({ examples: ['White shirt.'] }),
        ),
        productId: v.pipe(
          v.string(),
          v.description("Product's unique identifier number."),
          v.metadata({ examples: ['71'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          externalid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [123456789] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/ids',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
