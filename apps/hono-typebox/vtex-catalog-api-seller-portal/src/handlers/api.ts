import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ examples: ['tshirt'] })),
        from: Type.Optional(Type.String({ examples: ['1'] })),
        to: Type.Optional(Type.String({ examples: ['50'] })),
        orderBy: Type.Optional(Type.String({ examples: ['status,asc;name,asc'] })),
        name: Type.Optional(Type.String({ examples: ['Zwilling'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/brands',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        isActive: Type.Boolean({
          description:
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          examples: [true],
        }),
        name: Type.String({ description: 'Brand Name.', examples: ['Zwilling'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    tbValidator('param', Type.Object({ brandId: Type.String({ examples: ['863'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    tbValidator('param', Type.Object({ brandId: Type.String({ examples: ['20'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'Brand unique identifier number.', examples: ['20'] }),
        isActive: Type.Boolean({
          description:
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          examples: [true],
        }),
        name: Type.String({ description: 'Brand Name.', examples: ['Zwilling'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    tbValidator(
      'query',
      Type.Object({
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/category-tree',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roots: Type.Array(
          Type.Object({
            children: Type.Array(
              Type.Object(
                {
                  value: Type.Object(
                    {
                      id: Type.String({
                        description: 'Children category unique identifier number.',
                      }),
                      isActive: Type.Boolean({
                        description:
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                        examples: [false],
                      }),
                      name: Type.String({
                        description: 'Children category Name.',
                        examples: ['Perfumes'],
                      }),
                    },
                    {
                      description: 'Object with values of a children category.',
                      examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                    },
                  ),
                },
                { examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }] },
              ),
              {
                description: 'List of all children categories of the parent category.',
                examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
              },
            ),
            value: Type.Object(
              {
                id: Type.String({
                  description: 'Category unique identifier number.',
                  examples: ['1'],
                }),
                isActive: Type.Boolean({
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
                name: Type.String({
                  description: 'Category Name.',
                  examples: ['sandboxintegracao'],
                }),
              },
              {
                description: 'Object with values of a category.',
                examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
              },
            ),
          }),
          {
            description: 'List of all categories of the store.',
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({ description: 'Category name.', examples: ['Beauty'] }),
        parentId: Type.String({
          description: 'Parent category unique identifier number.',
          examples: ['567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    tbValidator('param', Type.Object({ categoryId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/products',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Array(
          Type.Object({
            name: Type.String({ description: 'Attribute name.', examples: ['Fabric'] }),
            value: Type.String({ description: 'Attribute value.', examples: ['Cotton'] }),
          }),
          {
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          },
        ),
        brandId: Type.String({
          description: "Product's Brand unique identifier number.",
          examples: ['1'],
        }),
        categoryIds: Type.Array(Type.String(), {
          description:
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          examples: [['732']],
        }),
        description: Type.Optional(
          Type.String({
            description:
              'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
            examples: ['Descrição camiseta VTEX'],
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          }),
        ),
        images: Type.Array(
          Type.Object({
            alt: Type.Optional(
              Type.String({ description: 'Image alternative description.', examples: ['imagem'] }),
            ),
            id: Type.String({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
            url: Type.String({
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
              examples: [
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              ],
            }),
          }),
          {
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          },
        ),
        name: Type.String({
          description:
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          examples: ['VTEX Shirt'],
        }),
        origin: Type.String({
          description:
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          examples: ['vtxleo7778'],
        }),
        skus: Type.Array(
          Type.Object({
            dimensions: Type.Object(
              {
                height: Type.Number({ description: 'SKU height.', examples: [2.1] }),
                length: Type.Number({ description: 'SKU length.', examples: [1.6] }),
                width: Type.Number({ description: 'SKU width.', examples: [1.5] }),
              },
              {
                description: 'SKU dimensions.',
                examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              },
            ),
            ean: Type.Optional(
              Type.String({
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                examples: ['978-1909621862'],
              }),
            ),
            externalId: Type.Optional(
              Type.String({
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
                examples: ['1909621862'],
              }),
            ),
            images: Type.Array(Type.Any(), {
              description: "SKU's images IDs.",
              examples: [['vtex_logo.jpg']],
            }),
            isActive: Type.Boolean({
              description: 'If the SKU is active (`true`) or inactive (`false`).',
              examples: [false],
            }),
            manufacturerCode: Type.Optional(
              Type.String({
                description: 'SKU reference code in the store.',
                examples: ['1234567'],
              }),
            ),
            name: Type.String({
              description:
                'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
              examples: ['VTEX Shirt Black Size S'],
            }),
            specs: Type.Union([
              Type.Array(
                Type.Object({
                  name: Type.String({
                    description: "SKU's specification name.",
                    examples: ['Color'],
                  }),
                  value: Type.String({
                    description: "SKU's specification values.",
                    examples: ['Black'],
                  }),
                }),
                {
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                },
              ),
              Type.Null(),
            ]),
            weight: Type.Integer({ description: 'SKU weight.', examples: [300] }),
          }),
          {
            description: 'SKUs of the product.',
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
          },
        ),
        slug: Type.String({
          description: 'Reference of the product in the URL of the store.',
          examples: ['/vtex-shirt'],
        }),
        specs: Type.Array(
          Type.Object({
            name: Type.String({ description: 'Specification name.', examples: ['Color'] }),
            values: Type.Array(Type.String(), {
              description: 'Specification values.',
              examples: [['Black', 'White']],
            }),
          }),
          {
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          },
        ),
        status: Type.String({
          description: 'Status of the product. Its values can be `active` or `inactive`.',
          examples: ['active'],
        }),
        taxCode: Type.Optional(
          Type.Union([
            Type.String({ description: 'Product tax code.', examples: ['123'] }),
            Type.Null(),
          ]),
        ),
        transportModal: Type.Optional(
          Type.Union([
            Type.String({ description: 'Transport modal of the product.', examples: ['1'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    tbValidator('param', Type.Object({ param: Type.String({ examples: ['external-id=189371'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String({ examples: ['189371'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String({ examples: ['189371'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Array(
          Type.Object({
            name: Type.String({ description: 'Attribute name.', examples: ['Fabric'] }),
            value: Type.String({ description: 'Attribute value.', examples: ['Cotton'] }),
          }),
          {
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          },
        ),
        brandId: Type.String({
          description: "Product's Brand unique identifier number.",
          examples: ['1'],
        }),
        categoryIds: Type.Array(Type.String(), {
          description:
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          examples: [['732']],
        }),
        externalId: Type.Optional(
          Type.String({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          }),
        ),
        id: Type.Optional(
          Type.String({ description: "Product's unique identifier number.", examples: ['189371'] }),
        ),
        images: Type.Array(
          Type.Object({
            alt: Type.Optional(
              Type.String({ description: 'Image alternative description.', examples: ['imagem'] }),
            ),
            id: Type.String({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
            url: Type.String({
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
              examples: [
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              ],
            }),
          }),
          {
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          },
        ),
        name: Type.String({
          description:
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          examples: ['Camiseta VTEX 10'],
        }),
        origin: Type.String({
          description:
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          examples: ['vtxleo7778'],
        }),
        skus: Type.Array(
          Type.Object({
            dimensions: Type.Object(
              {
                height: Type.Number({ description: 'SKU height.', examples: [2.1] }),
                length: Type.Number({ description: 'SKU length.', examples: [1.6] }),
                width: Type.Number({ description: 'SKU width.', examples: [1.5] }),
              },
              {
                description: 'SKU dimensions.',
                examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              },
            ),
            ean: Type.Optional(
              Type.String({
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                examples: ['978-1909621862'],
              }),
            ),
            externalId: Type.Optional(
              Type.String({
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
                examples: ['1909621862'],
              }),
            ),
            id: Type.Optional(
              Type.String({
                description:
                  'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                examples: ['182907'],
              }),
            ),
            images: Type.Array(Type.Any(), {
              description: "SKU's images IDs.",
              examples: [['vtex_logo.jpg']],
            }),
            isActive: Type.Boolean({
              description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
              examples: [false],
            }),
            manufacturerCode: Type.Optional(
              Type.String({
                description: 'SKU reference code in the store.',
                examples: ['1234567'],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                examples: ['VTEX Shirt Black Size S'],
              }),
            ),
            specs: Type.Union([
              Type.Array(
                Type.Object({
                  name: Type.String({
                    description: "SKU's specification name.",
                    examples: ['Color'],
                  }),
                  value: Type.String({
                    description: "SKU's specification values.",
                    examples: ['Black'],
                  }),
                }),
                {
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                },
              ),
              Type.Null(),
            ]),
            weight: Type.Integer({ description: 'SKU weight.', examples: [300] }),
          }),
          {
            description: 'SKUs of the product.',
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
          },
        ),
        slug: Type.String({
          description: 'Reference of the product in the URL of the store.',
          examples: ['/vtex-shirt'],
        }),
        specs: Type.Array(
          Type.Object({
            name: Type.String({ description: 'Specification name.', examples: ['Color'] }),
            values: Type.Array(Type.String(), {
              description: 'Specification values.',
              examples: [['Black', 'White']],
            }),
          }),
          {
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          },
        ),
        status: Type.String({
          description: 'Status of the product. Its values can be `active` or `inactive`.',
          examples: ['active'],
        }),
        taxCode: Type.Optional(
          Type.Union([
            Type.String({ description: 'Product tax code.', examples: ['123'] }),
            Type.Null(),
          ]),
        ),
        transportModal: Type.Optional(
          Type.Union([
            Type.String({ description: 'Transport modal of the product.', examples: ['1'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    tbValidator('param', Type.Object({ productId: Type.String({ examples: ['189371'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    tbValidator('param', Type.Object({ productId: Type.String({ examples: ['71'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.String({
          description: 'Product description.',
          examples: ['White shirt.'],
        }),
        productId: Type.String({
          description: "Product's unique identifier number.",
          examples: ['71'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String({ examples: ['1'] })),
        to: Type.Optional(Type.String({ examples: ['50'] })),
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        externalid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/ids',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String({ examples: ['1'] })),
        to: Type.Optional(Type.String({ examples: ['50'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
