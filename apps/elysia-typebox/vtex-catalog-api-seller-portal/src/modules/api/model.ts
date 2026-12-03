import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  ListBrandQuery: t.Object({
    q: t.Optional(t.String({ example: 'tshirt' })),
    from: t.Optional(t.String({ example: '1' })),
    to: t.Optional(t.String({ example: '50' })),
    orderBy: t.Optional(t.String({ example: 'status,asc;name,asc' })),
    name: t.Optional(t.String({ example: 'Zwilling' })),
  }),
  ListBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ListBrandResponse200: t.Object(
    {
      _metadata: t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            title: 'from',
            description: 'The first page of the interval of the brand list.',
          }),
          orderBy: t.String({
            example: 'name,desc',
            title: 'orderBy',
            description:
              'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
          }),
          to: t.Integer({
            maximum: 9007199254740991,
            example: 10,
            title: 'to',
            description: 'The last page of the interval of the brand list.',
          }),
          total: t.Integer({
            maximum: 9007199254740991,
            example: 1399,
            title: 'total',
            description: 'Total of brands on the list.',
          }),
        },
        {
          example: { from: 1, orderBy: 'name,desc', to: 10, total: 1399 },
          title: '_metadata',
          description: 'Information about the organization and exhibition of the brand list.',
        },
      ),
      data: t.Array(
        t.Object(
          {
            createdAt: t.String({
              example: '2021-01-18T14:41:45.696488+00:00',
              title: 'createdAt',
              description: 'Date when the brand was created.',
            }),
            id: t.String({
              example: '863',
              title: 'id',
              description: 'Brand unique identifier number.',
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description:
                'The condition defines if the brand is active (`true`) or inactive (`false`).',
            }),
            name: t.String({ example: 'Zwilling', title: 'name', description: 'Brand Name.' }),
            updatedAt: t.String({
              example: '2021-01-18T14:41:45.696488+00:00',
              title: 'updatedAt',
              description: 'Last date when the brand was updated.',
            }),
          },
          {
            example: {
              createdAt: '2021-01-18T14:41:45.696488+00:00',
              displayOnMenu: false,
              id: '863',
              isActive: false,
              name: 'Zwilling',
              score: 0,
              updatedAt: '2021-01-18T14:41:45.696488+00:00',
            },
            title: '',
          },
        ),
        { title: 'data', description: "List with information about the store's brands." },
      ),
    },
    { title: '' },
  ),
  PostBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PostBrandBody: t.Object(
    {
      isActive: t.Boolean({
        example: true,
        title: 'isActive',
        description: 'The condition defines if the brand is active (`true`) or inactive (`false`).',
      }),
      name: t.String({ example: 'Zwilling', title: 'name', description: 'Brand Name.' }),
    },
    { title: '' },
  ),
  PostBrandResponse200: t.Object(
    {
      createdAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'createdAt',
          description: 'Date when the brand was created.',
        }),
      ),
      id: t.Optional(
        t.String({ example: '863', title: 'id', description: 'Brand unique identifier number.' }),
      ),
      isActive: t.Optional(
        t.Boolean({
          example: true,
          title: 'isActive',
          description:
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Zwilling', title: 'name', description: 'Brand Name.' }),
      ),
      updatedAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'updatedAt',
          description: 'Last date when the brand was updated.',
        }),
      ),
    },
    { title: '' },
  ),
  GetBrandParams: t.Object({ brandId: t.String({ example: '863' }) }),
  GetBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetBrandResponse200: t.Object(
    {
      createdAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'createdAt',
          description: 'Date when the brand was created.',
        }),
      ),
      id: t.Optional(
        t.String({ example: '863', title: 'id', description: 'Brand unique identifier number.' }),
      ),
      isActive: t.Optional(
        t.Boolean({
          example: false,
          title: 'isActive',
          description:
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Zwilling', title: 'name', description: 'Brand Name.' }),
      ),
      updatedAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'updatedAt',
          description: 'Last date when the brand was updated.',
        }),
      ),
    },
    {
      example: {
        createdAt: '2021-01-18T14:41:45.696488+00:00',
        id: '863',
        isActive: false,
        name: 'Zwilling',
        updatedAt: '2021-01-18T14:41:45.696488+00:00',
      },
      title: '',
    },
  ),
  PutBrandParams: t.Object({ brandId: t.String({ example: '20' }) }),
  PutBrandHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PutBrandBody: t.Object(
    {
      id: t.String({ example: '20', title: 'id', description: 'Brand unique identifier number.' }),
      isActive: t.Boolean({
        example: true,
        title: 'isActive',
        description: 'The condition defines if the brand is active (`true`) or inactive (`false`).',
      }),
      name: t.String({ example: 'Zwilling', title: 'name', description: 'Brand Name.' }),
    },
    { title: '' },
  ),
  GetCategoryTreeQuery: t.Object({
    depth: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  GetCategoryTreeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetCategoryTreeResponse200: t.Object(
    {
      createdAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'createdAt',
          description: 'Date when the category tree was created.',
        }),
      ),
      roots: t.Array(
        t.Object(
          {
            children: t.Array(
              t.Object(
                {
                  value: t.Object(
                    {
                      id: t.String({
                        title: 'id',
                        description: 'Children category unique identifier number.',
                      }),
                      isActive: t.Boolean({
                        example: false,
                        title: 'isActive',
                        description:
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      }),
                      name: t.String({
                        example: 'Perfumes',
                        title: 'name',
                        description: 'Children category Name.',
                      }),
                    },
                    {
                      example: { id: '2', isActive: false, name: 'Perfumes' },
                      title: 'value',
                      description: 'Object with values of a children category.',
                    },
                  ),
                },
                { example: { value: { id: '2', isActive: false, name: 'Perfumes' } }, title: '' },
              ),
              {
                example: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                title: 'children',
                description: 'List of all children categories of the parent category.',
              },
            ),
            value: t.Object(
              {
                id: t.String({
                  example: '1',
                  title: 'id',
                  description: 'Category unique identifier number.',
                }),
                isActive: t.Boolean({
                  example: false,
                  title: 'isActive',
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                }),
                name: t.String({
                  example: 'sandboxintegracao',
                  title: 'name',
                  description: 'Category Name.',
                }),
              },
              {
                example: { id: '1', isActive: false, name: 'sandboxintegracao' },
                title: 'value',
                description: 'Object with values of a category.',
              },
            ),
          },
          { title: '' },
        ),
        {
          example: [
            {
              children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
              value: { id: '1', isActive: false, name: 'sandboxintegracao' },
            },
          ],
          title: 'roots',
          description: 'List of all categories of the store.',
        },
      ),
      updatedAt: t.Optional(
        t.String({
          example: '2021-01-18T14:41:45.696488+00:00',
          title: 'updatedAt',
          description: 'Last date when the category tree was updated.',
        }),
      ),
    },
    { title: '' },
  ),
  UpdateCategoryTreeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateCategoryTreeBody: t.Object(
    {
      roots: t.Array(
        t.Object(
          {
            children: t.Array(
              t.Object(
                {
                  value: t.Object(
                    {
                      id: t.String({
                        title: 'id',
                        description: 'Children category unique identifier number.',
                      }),
                      isActive: t.Boolean({
                        example: false,
                        title: 'isActive',
                        description:
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      }),
                      name: t.String({
                        example: 'Perfumes',
                        title: 'name',
                        description: 'Children category Name.',
                      }),
                    },
                    {
                      example: { id: '2', isActive: false, name: 'Perfumes' },
                      title: 'value',
                      description: 'Object with values of a children category.',
                    },
                  ),
                },
                { example: { value: { id: '2', isActive: false, name: 'Perfumes' } }, title: '' },
              ),
              {
                example: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                title: 'children',
                description: 'List of all children categories of the parent category.',
              },
            ),
            value: t.Object(
              {
                id: t.String({
                  example: '1',
                  title: 'id',
                  description: 'Category unique identifier number.',
                }),
                isActive: t.Boolean({
                  example: false,
                  title: 'isActive',
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                }),
                name: t.String({
                  example: 'sandboxintegracao',
                  title: 'name',
                  description: 'Category Name.',
                }),
              },
              {
                example: { id: '1', isActive: false, name: 'sandboxintegracao' },
                title: 'value',
                description: 'Object with values of a category.',
              },
            ),
          },
          { title: '' },
        ),
        {
          example: [
            {
              children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
              value: { id: '1', isActive: false, name: 'sandboxintegracao' },
            },
          ],
          title: 'roots',
          description: 'List of all categories of the store.',
        },
      ),
    },
    { title: '' },
  ),
  CreateCategoryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateCategoryBody: t.Object(
    {
      Name: t.String({ example: 'Beauty', title: 'Name', description: 'Category name.' }),
      parentId: t.String({
        example: '567',
        title: 'parentId',
        description: 'Parent category unique identifier number.',
      }),
    },
    { title: '' },
  ),
  CreateCategoryResponse200: t.Object(
    {
      children: t.Array(
        t.Object(
          {
            value: t.Object(
              {
                id: t.String({
                  title: 'id',
                  description: 'Children category unique identifier number.',
                }),
                isActive: t.Boolean({
                  example: false,
                  title: 'isActive',
                  description:
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                }),
                name: t.String({
                  example: 'Perfumes',
                  title: 'name',
                  description: 'Children category Name.',
                }),
              },
              {
                example: { id: '2', isActive: false, name: 'Perfumes' },
                title: 'value',
                description: 'Object with values of a children category.',
              },
            ),
          },
          { example: { value: { id: '2', isActive: false, name: 'Perfumes' } }, title: '' },
        ),
        {
          example: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
          title: 'children',
          description: 'List of all children categories of the parent category.',
        },
      ),
      value: t.Object(
        {
          id: t.String({
            example: '1',
            title: 'id',
            description: 'Category unique identifier number.',
          }),
          isActive: t.Boolean({
            example: false,
            title: 'isActive',
            description:
              'The condition defines if the category is active (`true`) or inactive (`false`).',
          }),
          name: t.String({
            example: 'sandboxintegracao',
            title: 'name',
            description: 'Category Name.',
          }),
        },
        {
          example: { id: '1', isActive: false, name: 'sandboxintegracao' },
          title: 'value',
          description: 'Object with values of a category.',
        },
      ),
    },
    { title: '' },
  ),
  GetbyidParams: t.Object({ categoryId: t.String({ example: '1' }) }),
  GetbyidHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetbyidResponse200: t.Object(
    {
      children: t.Array(
        t.Object(
          {
            value: t.Object(
              {
                id: t.String({
                  example: '234',
                  title: 'id',
                  description: 'Children category unique identifier number.',
                }),
                isActive: t.Boolean({
                  example: false,
                  title: 'isActive',
                  description:
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                }),
                name: t.String({
                  example: 'Perfumes',
                  title: 'name',
                  description: 'Children category Name.',
                }),
              },
              {
                example: { id: '2', isActive: false, name: 'Perfumes' },
                title: 'value',
                description: 'Object with values of a children category.',
              },
            ),
          },
          { example: { value: { id: '2', isActive: false, name: 'Perfumes' } }, title: '' },
        ),
        {
          example: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
          title: 'children',
          description: 'List of all children categories of the parent category.',
        },
      ),
      value: t.Object(
        {
          id: t.String({
            example: '1',
            title: 'id',
            description: 'Category unique identifier number.',
          }),
          isActive: t.Boolean({
            example: false,
            title: 'isActive',
            description:
              'The condition defines if the category is active (`true`) or inactive (`false`).',
          }),
          name: t.String({
            example: 'sandboxintegracao',
            title: 'name',
            description: 'Category Name.',
          }),
        },
        {
          example: { id: '1', isActive: false, name: 'sandboxintegracao' },
          title: 'value',
          description: 'Object with values of a category.',
        },
      ),
    },
    { title: '' },
  ),
  PostProductHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PostProductBody: t.Object(
    {
      attributes: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Fabric', title: 'name', description: 'Attribute name.' }),
            value: t.String({ example: 'Cotton', title: 'value', description: 'Attribute value.' }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Fabric', value: 'Cotton' },
            { name: 'Gender', value: 'Feminine' },
          ],
          title: 'attributes',
          description:
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
        },
      ),
      brandId: t.String({
        example: '1',
        title: 'brandId',
        description: "Product's Brand unique identifier number.",
      }),
      categoryIds: t.Array(t.String({ title: '' }), {
        example: ['732'],
        title: 'categoryIds',
        description:
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      }),
      description: t.Optional(
        t.String({
          example: 'Descrição camiseta VTEX',
          title: 'description',
          description:
            'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
        }),
      ),
      externalId: t.Optional(
        t.String({
          example: 'sandboxintegracao-310117347',
          title: 'externalId',
          description: 'Product reference unique identifier number in the store.',
        }),
      ),
      images: t.Array(
        t.Object(
          {
            alt: t.Optional(
              t.String({
                example: 'imagem',
                title: 'alt',
                description: 'Image alternative description.',
              }),
            ),
            id: t.String({ example: 'vtex_logo.jpg', title: 'id', description: 'Image ID.' }),
            url: t.String({
              example:
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              title: 'url',
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              alt: 'imagem',
              id: 'vtex_logo.jpg',
              url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
            },
          ],
          title: 'images',
          description: 'Information of the images of the product.',
        },
      ),
      name: t.String({
        example: 'VTEX Shirt',
        title: 'name',
        description:
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
      }),
      origin: t.String({
        example: 'vtxleo7778',
        title: 'origin',
        description:
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
      }),
      skus: t.Array(
        t.Object(
          {
            dimensions: t.Object(
              {
                height: t.Number({ example: 2.1, title: 'height', description: 'SKU height.' }),
                length: t.Number({ example: 1.6, title: 'length', description: 'SKU length.' }),
                width: t.Number({ example: 1.5, title: 'width', description: 'SKU width.' }),
              },
              {
                example: { height: 2.1, length: 1.6, width: 1.5 },
                title: 'dimensions',
                description: 'SKU dimensions.',
              },
            ),
            ean: t.Optional(
              t.String({
                example: '978-1909621862',
                title: 'ean',
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                example: '1909621862',
                title: 'externalId',
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
              }),
            ),
            images: t.Array(t.Unknown(), {
              example: ['vtex_logo.jpg'],
              title: 'images',
              description: "SKU's images IDs.",
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description: 'If the SKU is active (`true`) or inactive (`false`).',
            }),
            manufacturerCode: t.Optional(
              t.String({
                example: '1234567',
                title: 'code',
                description: 'SKU reference code in the store.',
              }),
            ),
            name: t.String({
              example: 'VTEX Shirt Black Size S',
              title: 'name',
              description:
                'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            }),
            specs: t.Union([
              t.Array(
                t.Object(
                  {
                    name: t.String({
                      example: 'Color',
                      title: 'name',
                      description: "SKU's specification name.",
                    }),
                    value: t.String({
                      example: 'Black',
                      title: 'value',
                      description: "SKU's specification values.",
                    }),
                  },
                  { title: '' },
                ),
                {
                  example: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  title: 'specs',
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                },
              ),
              t.Null(),
            ]),
            weight: t.Integer({
              maximum: 9007199254740991,
              example: 300,
              title: 'weight',
              description: 'SKU weight.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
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
          title: 'skus',
          description: 'SKUs of the product.',
        },
      ),
      slug: t.String({
        example: '/vtex-shirt',
        title: 'slug',
        description: 'Reference of the product in the URL of the store.',
      }),
      specs: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Color', title: 'name', description: 'Specification name.' }),
            values: t.Array(t.String({ title: '' }), {
              example: ['Black', 'White'],
              title: 'values',
              description: 'Specification values.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Color', values: ['Black', 'White'] },
            { name: 'Size', values: ['S', 'M', 'L'] },
          ],
          title: 'specs',
          description: 'Specifications that will differentiate the possible product SKUs.',
        },
      ),
      status: t.String({
        example: 'active',
        title: 'status',
        description: 'Status of the product. Its values can be `active` or `inactive`.',
      }),
      taxCode: t.Optional(
        t.Union([
          t.String({ example: '123', title: 'taxCode', description: 'Product tax code.' }),
          t.Null(),
        ]),
      ),
      transportModal: t.Optional(
        t.Union([
          t.String({
            example: '1',
            title: 'transportModal',
            description: 'Transport modal of the product.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: '' },
  ),
  PostProductResponse200: t.Object(
    {
      attributes: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Fabric', title: 'name', description: 'Attribute name.' }),
            value: t.String({ example: 'Cotton', title: 'value', description: 'Attribute value.' }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Fabric', value: 'Cotton' },
            { name: 'Gender', value: 'Feminine' },
          ],
          title: 'attributes',
          description:
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
        },
      ),
      brandId: t.String({
        example: '1',
        title: 'brandId',
        description: "Product's Brand unique identifier number.",
      }),
      brandName: t.String({
        example: 'AOC',
        title: 'brandName',
        description: 'Name of the Brand associated with the product.',
      }),
      categoryIds: t.Array(t.String({ title: '' }), {
        example: ['732'],
        title: 'categoryIds',
        description:
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      }),
      categoryNames: t.Array(t.String({ title: '' }), {
        example: ['/Men/Acessories/'],
        title: 'categoryNames',
        description: "Names of the product's categories, displayed in a path format.",
      }),
      createdAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'createdAt',
        description: 'Date when the product was created.',
      }),
      externalId: t.Optional(
        t.String({
          example: 'sandboxintegracao-310117347',
          title: 'externalId',
          description: 'Product reference unique identifier number in the store.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '189371',
          title: 'id',
          description: "Product's unique identifier number.",
        }),
      ),
      images: t.Array(
        t.Object(
          {
            alt: t.Optional(
              t.String({
                example: 'imagem',
                title: 'alt',
                description: 'Image alternative description.',
              }),
            ),
            id: t.String({ example: 'vtex_logo.jpg', title: 'id', description: 'Image ID.' }),
            url: t.String({
              example:
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              title: 'url',
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              alt: 'imagem',
              id: 'vtex_logo.jpg',
              url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
            },
          ],
          title: 'images',
          description: 'Information of the images of the product.',
        },
      ),
      name: t.String({
        example: 'VTEX 10 Shirt',
        title: 'name',
        description:
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
      }),
      origin: t.String({
        example: 'vtxleo7778',
        title: 'origin',
        description:
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
      }),
      skus: t.Array(
        t.Object(
          {
            dimensions: t.Object(
              {
                height: t.Number({ example: 2.1, title: 'height', description: 'SKU height.' }),
                length: t.Number({ example: 1.6, title: 'length', description: 'SKU length.' }),
                width: t.Number({ example: 1.5, title: 'width', description: 'SKU width.' }),
              },
              {
                example: { height: 2.1, length: 1.6, width: 1.5 },
                title: 'dimensions',
                description: 'SKU dimensions.',
              },
            ),
            ean: t.Optional(
              t.String({
                example: '978-1909621862',
                title: 'ean',
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                example: '1909621862',
                title: 'externalId',
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
              }),
            ),
            id: t.String({
              example: '182907',
              title: 'id',
              description: 'SKU unique identifier number.',
            }),
            images: t.Array(t.Unknown(), {
              example: ['vtex_logo.jpg'],
              title: 'images',
              description: "SKU's images IDs.",
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description: 'If the SKU is active (`true`) or inactive (`false`).',
            }),
            manufacturerCode: t.Optional(
              t.String({
                example: '1234567',
                title: 'code',
                description: 'SKU reference code in the store.',
              }),
            ),
            name: t.Optional(
              t.String({
                example: 'VTEX Shirt Black Size S',
                title: 'name',
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
              }),
            ),
            specs: t.Union([
              t.Array(
                t.Object(
                  {
                    name: t.String({
                      example: 'Color',
                      title: 'name',
                      description: "SKU's specification name.",
                    }),
                    value: t.String({
                      example: 'Black',
                      title: 'value',
                      description: "SKU's specification values.",
                    }),
                  },
                  { title: '' },
                ),
                {
                  example: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  title: 'specs',
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                },
              ),
              t.Null(),
            ]),
            weight: t.Integer({
              maximum: 9007199254740991,
              example: 300,
              title: 'weight',
              description: 'SKU weight.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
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
          title: 'skus',
          description: 'SKUs of the product.',
        },
      ),
      slug: t.String({
        example: '/vtex-shirt',
        title: 'slug',
        description: 'Reference of the product in the URL of the store.',
      }),
      specs: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Color', title: 'name', description: 'Specification name.' }),
            values: t.Array(t.String({ title: '' }), {
              example: ['Black', 'White'],
              title: 'values',
              description: 'Specification values.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Color', values: ['Black', 'White'] },
            { name: 'Size', values: ['S', 'M', 'L'] },
          ],
          title: 'specs',
          description: 'Specifications that will differentiate the possible product SKUs.',
        },
      ),
      status: t.String({
        example: 'active',
        title: 'status',
        description: 'Status of the product. Its values can be `active` or `inactive`.',
      }),
      taxCode: t.Optional(
        t.Union([
          t.String({ example: '123', title: 'taxCode', description: 'Product tax code.' }),
          t.Null(),
        ]),
      ),
      transportModal: t.Optional(
        t.Union([
          t.String({
            example: '1',
            title: 'transportModal',
            description: 'Transport modal of the product.',
          }),
          t.Null(),
        ]),
      ),
      updatedAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'updatedAt',
        description: 'Last date when the product was updated.',
      }),
    },
    { title: '' },
  ),
  GetProductQueryParams: t.Object({ productId: t.String({ example: 'external-id=189371' }) }),
  GetProductQueryHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductQueryResponse200: t.Object(
    {
      attributes: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Fabric', title: 'name', description: 'Attribute name.' }),
            value: t.String({ example: 'Cotton', title: 'value', description: 'Attribute value.' }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Fabric', value: 'Cotton' },
            { name: 'Gender', value: 'Feminine' },
          ],
          title: 'attributes',
          description:
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
        },
      ),
      brandId: t.String({
        example: '1',
        title: 'brandId',
        description: "Product's Brand unique identifier number.",
      }),
      brandName: t.String({
        example: 'AOC',
        title: 'brandName',
        description: 'Name of the Brand associated with the product.',
      }),
      categoryIds: t.Array(t.String({ title: '' }), {
        example: ['732'],
        title: 'categoryIds',
        description:
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      }),
      categoryNames: t.Array(t.String({ title: '' }), {
        example: ['/Men/Acessories/'],
        title: 'categoryNames',
        description: "Names of the product's categories, displayed in a path format.",
      }),
      createdAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'createdAt',
        description: 'Date when the product was created.',
      }),
      externalId: t.Optional(
        t.String({
          example: 'sandboxintegracao-310117347',
          title: 'externalId',
          description: 'Product reference unique identifier number in the store.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '189371',
          title: 'id',
          description: "Product's unique identifier number.",
        }),
      ),
      images: t.Array(
        t.Object(
          {
            alt: t.Optional(
              t.String({
                example: 'imagem',
                title: 'alt',
                description: 'Image alternative description.',
              }),
            ),
            id: t.String({ example: 'vtex_logo.jpg', title: 'id', description: 'Image ID.' }),
            url: t.String({
              example:
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              title: 'url',
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              alt: 'imagem',
              id: 'vtex_logo.jpg',
              url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
            },
          ],
          title: 'images',
          description: 'Information of the images of the product.',
        },
      ),
      name: t.String({
        example: 'Camiseta VTEX 10',
        title: 'name',
        description:
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
      }),
      origin: t.String({
        example: 'vtxleo7778',
        title: 'origin',
        description:
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
      }),
      skus: t.Array(
        t.Object(
          {
            dimensions: t.Object(
              {
                height: t.Number({ example: 2.1, title: 'height', description: 'SKU height.' }),
                length: t.Number({ example: 1.6, title: 'length', description: 'SKU length.' }),
                width: t.Number({ example: 1.5, title: 'width', description: 'SKU width.' }),
              },
              {
                example: { height: 2.1, length: 1.6, width: 1.5 },
                title: 'dimensions',
                description: 'SKU dimensions.',
              },
            ),
            ean: t.Optional(
              t.String({
                example: '978-1909621862',
                title: 'ean',
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                example: '1909621862',
                title: 'externalId',
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
              }),
            ),
            id: t.String({
              example: '182907',
              title: 'id',
              description: 'SKU unique identifier number.',
            }),
            images: t.Array(t.Unknown(), {
              example: ['vtex_logo.jpg'],
              title: 'images',
              description: "SKU's images IDs.",
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description: 'If the SKU is active (`true`) or inactive (`false`).',
            }),
            manufacturerCode: t.Optional(
              t.String({
                example: '1234567',
                title: 'code',
                description: 'SKU reference code in the store.',
              }),
            ),
            specs: t.Union([
              t.Array(
                t.Object(
                  {
                    name: t.String({
                      example: 'Color',
                      title: 'name',
                      description: "SKU's specification name.",
                    }),
                    value: t.String({
                      example: 'Black',
                      title: 'value',
                      description: "SKU's specification values.",
                    }),
                  },
                  { title: '' },
                ),
                {
                  example: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  title: 'specs',
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                },
              ),
              t.Null(),
            ]),
            weight: t.Integer({
              maximum: 9007199254740991,
              example: 300,
              title: 'weight',
              description: 'SKU weight.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              dimensions: { height: 2.1, length: 1.6, width: 1.5 },
              ean: '978-1909621862',
              externalId: '1909621862',
              id: '182907',
              images: ['vtex_logo.jpg'],
              isActive: true,
              manufacturerCode: '1234567',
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
              specs: [
                { name: 'Color', value: 'White' },
                { name: 'Size', value: 'L' },
              ],
              weight: 300,
            },
          ],
          title: 'skus',
          description: 'SKUs of the product.',
        },
      ),
      slug: t.String({
        example: '/vtex-shirt',
        title: 'slug',
        description: 'Reference of the product in the URL of the store.',
      }),
      specs: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Color', title: 'name', description: 'Specification name.' }),
            values: t.Array(t.String({ title: '' }), {
              example: ['Black', 'White'],
              title: 'values',
              description: 'Specification values.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Color', values: ['Black', 'White'] },
            { name: 'Size', values: ['S', 'M', 'L'] },
          ],
          title: 'specs',
          description: 'Specifications that will differentiate the possible product SKUs.',
        },
      ),
      status: t.String({
        example: 'active',
        title: 'status',
        description: 'Status of the product. Its values can be `active` or `inactive`.',
      }),
      taxCode: t.Optional(
        t.String({ example: '123', title: 'taxCode', description: 'Product tax code.' }),
      ),
      transportModal: t.Optional(
        t.String({
          example: '1',
          title: 'transportModal',
          description: 'Transport modal of the product.',
        }),
      ),
      updatedAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'updatedAt',
        description: 'Last date when the product was updated.',
      }),
    },
    { title: '' },
  ),
  GetProductParams: t.Object({ productId: t.String({ example: '189371' }) }),
  GetProductHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductResponse200: t.Object(
    {
      attributes: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Fabric', title: 'name', description: 'Attribute name.' }),
            value: t.String({ example: 'Cotton', title: 'value', description: 'Attribute value.' }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Fabric', value: 'Cotton' },
            { name: 'Gender', value: 'Feminine' },
          ],
          title: 'attributes',
          description:
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
        },
      ),
      brandId: t.String({
        example: '1',
        title: 'brandId',
        description: "Product's Brand unique identifier number.",
      }),
      brandName: t.String({
        example: 'AOC',
        title: 'brandName',
        description: 'Name of the Brand associated with the product.',
      }),
      categoryIds: t.Array(t.String({ title: '' }), {
        example: ['732'],
        title: 'categoryIds',
        description:
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      }),
      categoryNames: t.Array(t.String({ title: '' }), {
        example: ['/Men/Acessories/'],
        title: 'categoryNames',
        description: "Names of the product's categories, displayed in a path format.",
      }),
      createdAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'createdAt',
        description: 'Date when the product was created.',
      }),
      externalId: t.Optional(
        t.String({
          example: 'sandboxintegracao-310117347',
          title: 'externalId',
          description: 'Product reference unique identifier number in the store.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '189371',
          title: 'id',
          description: "Product's unique identifier number.",
        }),
      ),
      images: t.Array(
        t.Object(
          {
            alt: t.Optional(
              t.String({
                example: 'imagem',
                title: 'alt',
                description: 'Image alternative description.',
              }),
            ),
            id: t.String({ example: 'vtex_logo.jpg', title: 'id', description: 'Image ID.' }),
            url: t.String({
              example:
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              title: 'url',
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              alt: 'imagem',
              id: 'vtex_logo.jpg',
              url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
            },
          ],
          title: 'images',
          description: 'Information of the images of the product.',
        },
      ),
      name: t.String({
        example: 'Camiseta VTEX 10',
        title: 'name',
        description:
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
      }),
      origin: t.String({
        example: 'vtxleo7778',
        title: 'origin',
        description:
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
      }),
      skus: t.Array(
        t.Object(
          {
            dimensions: t.Object(
              {
                height: t.Number({ example: 2.1, title: 'height', description: 'SKU height.' }),
                length: t.Number({ example: 1.6, title: 'length', description: 'SKU length.' }),
                width: t.Number({ example: 1.5, title: 'width', description: 'SKU width.' }),
              },
              {
                example: { height: 2.1, length: 1.6, width: 1.5 },
                title: 'dimensions',
                description: 'SKU dimensions.',
              },
            ),
            ean: t.Optional(
              t.String({
                example: '978-1909621862',
                title: 'ean',
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                example: '1909621862',
                title: 'externalId',
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
              }),
            ),
            id: t.String({
              example: '182907',
              title: 'id',
              description: 'SKU unique identifier number.',
            }),
            images: t.Array(t.Unknown(), {
              example: ['vtex_logo.jpg'],
              title: 'images',
              description: "SKU's images IDs.",
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description: 'If the SKU is active (`true`) or inactive (`false`).',
            }),
            manufacturerCode: t.Optional(
              t.String({
                example: '1234567',
                title: 'code',
                description: 'SKU reference code in the store.',
              }),
            ),
            specs: t.Union([
              t.Array(
                t.Object(
                  {
                    name: t.String({
                      example: 'Color',
                      title: 'name',
                      description: "SKU's specification name.",
                    }),
                    value: t.String({
                      example: 'Black',
                      title: 'value',
                      description: "SKU's specification values.",
                    }),
                  },
                  { title: '' },
                ),
                {
                  example: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  title: 'specs',
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                },
              ),
              t.Null(),
            ]),
            weight: t.Integer({
              maximum: 9007199254740991,
              example: 300,
              title: 'weight',
              description: 'SKU weight.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              dimensions: { height: 2.1, length: 1.6, width: 1.5 },
              ean: '978-1909621862',
              externalId: '1909621862',
              id: '182907',
              images: ['vtex_logo.jpg'],
              isActive: true,
              manufacturerCode: '1234567',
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
              specs: [
                { name: 'Color', value: 'White' },
                { name: 'Size', value: 'L' },
              ],
              weight: 300,
            },
          ],
          title: 'skus',
          description: 'SKUs of the product.',
        },
      ),
      slug: t.String({
        example: '/vtex-shirt',
        title: 'slug',
        description: 'Reference of the product in the URL of the store.',
      }),
      specs: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Color', title: 'name', description: 'Specification name.' }),
            values: t.Array(t.String({ title: '' }), {
              example: ['Black', 'White'],
              title: 'values',
              description: 'Specification values.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Color', values: ['Black', 'White'] },
            { name: 'Size', values: ['S', 'M', 'L'] },
          ],
          title: 'specs',
          description: 'Specifications that will differentiate the possible product SKUs.',
        },
      ),
      status: t.String({
        example: 'active',
        title: 'status',
        description: 'Status of the product. Its values can be `active` or `inactive`.',
      }),
      taxCode: t.Optional(
        t.Union([
          t.String({ example: '123', title: 'taxCode', description: 'Product tax code.' }),
          t.Null(),
        ]),
      ),
      transportModal: t.Optional(
        t.Union([
          t.String({
            example: '1',
            title: 'transportModal',
            description: 'Transport modal of the product.',
          }),
          t.Null(),
        ]),
      ),
      updatedAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'updatedAt',
        description: 'Last date when the product was updated.',
      }),
    },
    { title: '' },
  ),
  PutProductParams: t.Object({ productId: t.String({ example: '189371' }) }),
  PutProductHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PutProductBody: t.Object(
    {
      attributes: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Fabric', title: 'name', description: 'Attribute name.' }),
            value: t.String({ example: 'Cotton', title: 'value', description: 'Attribute value.' }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Fabric', value: 'Cotton' },
            { name: 'Gender', value: 'Feminine' },
          ],
          title: 'attributes',
          description:
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
        },
      ),
      brandId: t.String({
        example: '1',
        title: 'brandId',
        description: "Product's Brand unique identifier number.",
      }),
      categoryIds: t.Array(t.String({ title: '' }), {
        example: ['732'],
        title: 'categoryIds',
        description:
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
      }),
      externalId: t.Optional(
        t.String({
          example: 'sandboxintegracao-310117347',
          title: 'externalId',
          description: 'Product reference unique identifier number in the store.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '189371',
          title: 'id',
          description: "Product's unique identifier number.",
        }),
      ),
      images: t.Array(
        t.Object(
          {
            alt: t.Optional(
              t.String({
                example: 'imagem',
                title: 'alt',
                description: 'Image alternative description.',
              }),
            ),
            id: t.String({ example: 'vtex_logo.jpg', title: 'id', description: 'Image ID.' }),
            url: t.String({
              example:
                'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
              title: 'url',
              description:
                'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            {
              alt: 'imagem',
              id: 'vtex_logo.jpg',
              url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
            },
          ],
          title: 'images',
          description: 'Information of the images of the product.',
        },
      ),
      name: t.String({
        example: 'Camiseta VTEX 10',
        title: 'name',
        description:
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
      }),
      origin: t.String({
        example: 'vtxleo7778',
        title: 'origin',
        description:
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
      }),
      skus: t.Array(
        t.Object(
          {
            dimensions: t.Object(
              {
                height: t.Number({ example: 2.1, title: 'height', description: 'SKU height.' }),
                length: t.Number({ example: 1.6, title: 'length', description: 'SKU length.' }),
                width: t.Number({ example: 1.5, title: 'width', description: 'SKU width.' }),
              },
              {
                example: { height: 2.1, length: 1.6, width: 1.5 },
                title: 'dimensions',
                description: 'SKU dimensions.',
              },
            ),
            ean: t.Optional(
              t.String({
                example: '978-1909621862',
                title: 'ean',
                description:
                  'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                example: '1909621862',
                title: 'externalId',
                description:
                  "Unique reference code created to improve the store's organization. This is not a required field.",
              }),
            ),
            id: t.Optional(
              t.String({
                example: '182907',
                title: 'id',
                description:
                  'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
              }),
            ),
            images: t.Array(t.Unknown(), {
              example: ['vtex_logo.jpg'],
              title: 'images',
              description: "SKU's images IDs.",
            }),
            isActive: t.Boolean({
              example: false,
              title: 'isActive',
              description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
            }),
            manufacturerCode: t.Optional(
              t.String({
                example: '1234567',
                title: 'code',
                description: 'SKU reference code in the store.',
              }),
            ),
            name: t.Optional(
              t.String({
                example: 'VTEX Shirt Black Size S',
                title: 'name',
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
              }),
            ),
            specs: t.Union([
              t.Array(
                t.Object(
                  {
                    name: t.String({
                      example: 'Color',
                      title: 'name',
                      description: "SKU's specification name.",
                    }),
                    value: t.String({
                      example: 'Black',
                      title: 'value',
                      description: "SKU's specification values.",
                    }),
                  },
                  { title: '' },
                ),
                {
                  example: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  title: 'specs',
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                },
              ),
              t.Null(),
            ]),
            weight: t.Integer({
              maximum: 9007199254740991,
              example: 300,
              title: 'weight',
              description: 'SKU weight.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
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
          title: 'skus',
          description: 'SKUs of the product.',
        },
      ),
      slug: t.String({
        example: '/vtex-shirt',
        title: 'slug',
        description: 'Reference of the product in the URL of the store.',
      }),
      specs: t.Array(
        t.Object(
          {
            name: t.String({ example: 'Color', title: 'name', description: 'Specification name.' }),
            values: t.Array(t.String({ title: '' }), {
              example: ['Black', 'White'],
              title: 'values',
              description: 'Specification values.',
            }),
          },
          { title: '' },
        ),
        {
          example: [
            { name: 'Color', values: ['Black', 'White'] },
            { name: 'Size', values: ['S', 'M', 'L'] },
          ],
          title: 'specs',
          description: 'Specifications that will differentiate the possible product SKUs.',
        },
      ),
      status: t.String({
        example: 'active',
        title: 'status',
        description: 'Status of the product. Its values can be `active` or `inactive`.',
      }),
      taxCode: t.Optional(
        t.Union([
          t.String({ example: '123', title: 'taxCode', description: 'Product tax code.' }),
          t.Null(),
        ]),
      ),
      transportModal: t.Optional(
        t.Union([
          t.String({
            example: '1',
            title: 'transportModal',
            description: 'Transport modal of the product.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: '' },
  ),
  GetProductDescriptionParams: t.Object({ productId: t.String({ example: '189371' }) }),
  GetProductDescriptionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductDescriptionResponse200: t.Object(
    {
      createdAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'createdAt',
        description: 'Date when the brand was created.',
      }),
      productId: t.String({
        example: '61',
        title: 'id',
        description: "Product's unique identifier number.",
      }),
      updatedAt: t.String({
        example: '2021-01-18T14:41:45.696488+00:00',
        title: 'updatedAt',
        description: 'Last date when the brand was updated.',
      }),
    },
    { title: '' },
  ),
  PutProductDescriptionParams: t.Object({ productId: t.String({ example: '71' }) }),
  PutProductDescriptionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PutProductDescriptionBody: t.Object(
    {
      description: t.String({
        example: 'White shirt.',
        title: 'description',
        description: 'Product description.',
      }),
      productId: t.String({
        example: '71',
        title: 'productId',
        description: "Product's unique identifier number.",
      }),
    },
    { title: '' },
  ),
  SearchSKUQuery: t.Object({
    from: t.Optional(t.String({ example: '1' })),
    to: t.Optional(t.String({ example: '50' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    externalid: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123456789 })),
  }),
  SearchSKUHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SearchSKUResponse200: t.Object(
    {
      _metadata: t.Optional(
        t.Object(
          {
            from: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The first page of the interval of the SKU list.',
              }),
            ),
            to: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The last page of the interval of the SKU list.',
              }),
            ),
            total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total of SKUs on the list.' }),
            ),
          },
          { description: 'Information about the organization and exhibition of the SKU list.' },
        ),
      ),
      data: t.Optional(
        t.Array(
          t.Object(
            {
              externalId: t.Optional(
                t.String({
                  description:
                    'Unique identifier number of the association of the SKU with a Franchise Account.',
                }),
              ),
              id: t.Optional(t.String({ description: 'SKU unique identifier number.' })),
              productId: t.Optional(t.String({ description: 'Product unique identifier number.' })),
            },
            { title: '' },
          ),
          { description: 'List with information about the SKU.' },
        ),
      ),
    },
    { title: '' },
  ),
  ListSKUQuery: t.Object({
    from: t.Optional(t.String({ example: '1' })),
    to: t.Optional(t.String({ example: '50' })),
  }),
  ListSKUHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ListSKUResponse200: t.Object(
    {
      _metadata: t.Optional(
        t.Object(
          {
            from: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The first page of the interval of the SKU list.',
              }),
            ),
            to: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The last page of the interval of the SKU list.',
              }),
            ),
            total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total of SKUs on the list.' }),
            ),
          },
          { description: 'Information about the organization and exhibition of the SKU list.' },
        ),
      ),
      data: t.Optional(
        t.Array(t.String({ description: 'SKU unique identifier number.' }), {
          description: 'List with information about the SKU.',
        }),
      ),
    },
    { title: '' },
  ),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
