import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tshirt'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['status,asc;name,asc'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Zwilling'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/brands',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['863'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['20'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Brand unique identifier number.',
            jsonSchemaExamples: ['20'],
          }),
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/category-tree',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roots: Schema.Array(
            Schema.Struct({
              children: Schema.Array(
                Schema.Struct({
                  value: Schema.Struct({
                    id: Schema.String.annotate({
                      description: 'Children category unique identifier number.',
                    }),
                    isActive: Schema.Boolean.annotate({
                      description:
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      jsonSchemaExamples: [false],
                    }),
                    name: Schema.String.annotate({
                      description: 'Children category Name.',
                      jsonSchemaExamples: ['Perfumes'],
                    }),
                  }).annotate({
                    description: 'Object with values of a children category.',
                    jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
                }).annotate({
                  jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                }),
              ).annotate({
                description: 'List of all children categories of the parent category.',
                jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
              }),
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Category unique identifier number.',
                  jsonSchemaExamples: ['1'],
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Category Name.',
                  jsonSchemaExamples: ['sandboxintegracao'],
                }),
              }).annotate({
                description: 'Object with values of a category.',
                jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
              }),
            }),
          ).annotate({
            description: 'List of all categories of the store.',
            jsonSchemaExamples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Beauty'],
          }),
          parentId: Schema.String.annotate({
            description: 'Parent category unique identifier number.',
            jsonSchemaExamples: ['567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/products',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
              jsonSchemaExamples: ['Descrição camiseta VTEX'],
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['VTEX Shirt'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.String.annotate({
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                jsonSchemaExamples: ['VTEX Shirt Black Size S'],
              }),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.String.annotate({ jsonSchemaExamples: ['external-id=189371'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['Camiseta VTEX 10'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  jsonSchemaExamples: ['182907'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  jsonSchemaExamples: ['VTEX Shirt Black Size S'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'Product description.',
            jsonSchemaExamples: ['White shirt.'],
          }),
          productId: Schema.String.annotate({
            description: "Product's unique identifier number.",
            jsonSchemaExamples: ['71'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          externalid: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [123456789] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
