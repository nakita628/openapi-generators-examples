import { t } from 'elysia'

export const DataSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12312 })),
  name: t.Optional(t.String({ example: 'Sample Data' })),
})

export const BatchDataSchema = t.Array(
  t.Object({
    data: t.Optional(DataSchema),
    template: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 52272, description: 'Template id' }),
    ),
  }),
  {
    example: [
      { data: { key: 'value' }, template: 52272 },
      { data: { key2: 'value2' }, template: 52273 },
    ],
  },
)

export const ComponentSchema = t.Object(
  {
    cls: t.Optional(
      t.UnionEnum(
        [
          'labelComponent',
          'numberComponent',
          'textComponent',
          'imageComponent',
          'dateComponent',
          'hlineComponent',
          'vlineComponent',
          'tableComponent',
          'compositeComponent',
          'barcodeComponent',
          'qrcodeComponent',
          'chartComponent',
          'rectangleComponent',
          'headerComponent',
          'footerComponent',
          'checkboxComponent',
          'radioComponent',
        ],
        {
          example: 'labelComponent',
          description: 'Defines component class/type',
          default: undefined,
        },
      ),
    ),
    dataIndex: t.Optional(
      t.String({
        example: 'line_items',
        description:
          'Defines data field for Table and Container components which are used to iterate over list of items',
      }),
    ),
    height: t.Optional(t.Number({ example: 1, description: 'Height in units' })),
    id: t.Optional(t.String({ example: 'component-12313', description: 'Component id' })),
    left: t.Optional(
      t.Number({ example: 2.5, description: 'Position from the page left in units' }),
    ),
    top: t.Optional(t.Number({ example: 4.2, description: 'Position from the page top in units' })),
    value: t.Optional(t.String({ example: '${price}', description: 'Component value' })),
    width: t.Optional(t.Number({ example: 3.5, description: 'Width in units' })),
    zindex: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 102,
        description:
          'Defines the rendering order on page. Components with smaller zindex are rendered before',
      }),
    ),
  },
  { description: 'Template component definition' },
)

export const TemplateSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 24382, description: 'Unique identifier' }),
    ),
    modified: t.Optional(
      t.String({
        example: '2017-10-21 11:49:28',
        description: 'Timestamp when the template was modified',
      }),
    ),
    name: t.Optional(t.String({ example: 'Invoice template', description: 'Template name' })),
    owner: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if the workspace is the owner of the template',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['invoice', 'orders'],
        description: 'A list of tags assigned to a template',
      }),
    ),
  },
  { description: 'Template object' },
)

export const TemplateDefinitionSchema = t.Object({
  dataSettings: t.Optional(
    t.Object(
      { filterBy: t.Optional(t.Array(t.Object({}))), sortBy: t.Optional(t.Array(t.Object({}))) },
      { description: 'Defines filter and sort option for root data set.' },
    ),
  ),
  editor: t.Optional(
    t.Object(
      { heightMultiplier: t.Optional(t.Number({ example: 2 })) },
      { description: 'Configuration preferences for the editor' },
    ),
  ),
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 24382, description: 'Unique identifier' }),
  ),
  isDraft: t.Optional(
    t.Boolean({ example: true, description: 'Indicates if the template is a draft or published.' }),
  ),
  layout: t.Optional(
    t.Object(
      {
        emptyLabels: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'Defines how many pages or labels should be empty',
          }),
        ),
        format: t.Optional(
          t.UnionEnum(['A4', 'letter', 'custom'], {
            example: 'A4',
            description: 'Defines template page size',
            default: undefined,
          }),
        ),
        height: t.Optional(t.Number({ example: 29.7, description: 'Page height in units' })),
        margins: t.Optional(
          t.Object(
            {
              bottom: t.Optional(t.Number({ example: 0.5 })),
              left: t.Optional(t.Number({ example: 0.5 })),
              right: t.Optional(t.Number({ example: 0.5 })),
              top: t.Optional(t.Number({ example: 0.5 })),
            },
            { description: 'Page margins in units' },
          ),
        ),
        orientation: t.Optional(
          t.UnionEnum(['portrait', 'landscape'], {
            example: 'portrait',
            description: 'Page orientation',
            default: undefined,
          }),
        ),
        repeatLayout: t.Optional(
          t.Union([
            t.Object(
              {
                format: t.Optional(
                  t.UnionEnum(['A4', 'letter', 'custom'], {
                    example: 'A4',
                    description: 'Defines template page size',
                    default: undefined,
                  }),
                ),
                height: t.Optional(
                  t.Number({ example: 29.7, description: 'Page height in units' }),
                ),
                width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
              },
              {
                description: 'Defines page size if layout is repeated on the page e.g sheet labels',
              },
            ),
            t.Null(),
          ]),
        ),
        rotation: t.Optional(
          t.UnionEnum([0, 90, 180, 270], {
            example: 0,
            description: 'Page rotation in degrees',
            default: undefined,
          }),
        ),
        unit: t.Optional(
          t.UnionEnum(['cm', 'in'], {
            example: 'cm',
            description: 'Measure unit',
            default: undefined,
          }),
        ),
        width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
      },
      { description: 'Defines template layout (e.g page format, margins).' },
    ),
  ),
  name: t.Optional(t.String({ example: 'Invoice template', description: 'Template name' })),
  pages: t.Optional(
    t.Array(
      t.Object({
        components: t.Optional(t.Array(ComponentSchema)),
        height: t.Optional(t.Number({ example: 29.7, description: 'Page height in units' })),
        margins: t.Optional(
          t.Object({
            bottom: t.Optional(
              t.Number({ example: 0.5, description: 'Page or label margin from bottom' }),
            ),
            right: t.Optional(
              t.Number({ example: 0.5, description: 'Page or label margin from right' }),
            ),
          }),
        ),
        width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
      }),
      { description: 'Defines page or label size, margins and components on page or label' },
    ),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['invoice', 'orders'],
      description: 'A list of tags assigned to a template',
    }),
  ),
})

export const TemplateDefinitionNewSchema = t.Object(
  {
    isDraft: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if the template is a draft or published.',
      }),
    ),
    layout: t.Optional(
      t.Object(
        {
          emptyLabels: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Defines how many pages or labels should be empty',
            }),
          ),
          format: t.Optional(
            t.UnionEnum(['A4', 'letter', 'custom'], {
              example: 'A4',
              description: 'Defines template page size',
              default: undefined,
            }),
          ),
          height: t.Optional(t.Number({ example: 29.7, description: 'Page height in units' })),
          margins: t.Optional(
            t.Object(
              {
                bottom: t.Optional(t.Number({ example: 0.5 })),
                left: t.Optional(t.Number({ example: 0.5 })),
                right: t.Optional(t.Number({ example: 0.5 })),
                top: t.Optional(t.Number({ example: 0.5 })),
              },
              { description: 'Page margins in units' },
            ),
          ),
          orientation: t.Optional(
            t.UnionEnum(['portrait', 'landscape'], {
              example: 'portrait',
              description: 'Page orientation',
              default: undefined,
            }),
          ),
          repeatLayout: t.Optional(
            t.Union([
              t.Object(
                {
                  format: t.Optional(
                    t.UnionEnum(['A4', 'letter', 'custom'], {
                      example: 'A4',
                      description: 'Defines template page size',
                      default: undefined,
                    }),
                  ),
                  height: t.Optional(
                    t.Number({ example: 29.7, description: 'Page height in units' }),
                  ),
                  width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
                },
                {
                  description:
                    'Defines page size if layout is repeated on the page e.g sheet labels',
                },
              ),
              t.Null(),
            ]),
          ),
          rotaion: t.Optional(
            t.UnionEnum([0, 90, 180, 270], {
              example: 0,
              description: 'Page rotation in degrees',
              default: undefined,
            }),
          ),
          unit: t.Optional(
            t.UnionEnum(['cm', 'in'], {
              example: 'cm',
              description: 'Measure unit',
              default: undefined,
            }),
          ),
          width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
        },
        { description: 'Defines template layout (e.g page format, margins).' },
      ),
    ),
    name: t.String({ example: 'Invoice template', description: 'Template name' }),
    pages: t.Optional(
      t.Array(
        t.Object({
          components: t.Optional(t.Array(ComponentSchema)),
          height: t.Optional(t.Number({ example: 29.7, description: 'Page height in units' })),
          margins: t.Optional(
            t.Object({
              bottom: t.Optional(
                t.Number({ example: 0.5, description: 'Page or label margin from bottom' }),
              ),
              right: t.Optional(
                t.Number({ example: 0.5, description: 'Page or label margin from right' }),
              ),
            }),
          ),
          width: t.Optional(t.Number({ example: 21, description: 'Page width in units' })),
        }),
        { description: 'Defines page or label size, margins and components on page or label' },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['invoice', 'orders'],
        description: 'A list of tags assigned to a template',
      }),
    ),
  },
  { description: 'Template configuration' },
)

export const WorkspaceSchema = t.Object({
  created_at: t.Optional(t.String({ example: '2020-04-01 12:03:12' })),
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Internal workspace id' }),
  ),
  identifier: t.Optional(
    t.String({
      example: 'demo.example@actualreports.com',
      description: 'The unique workspace idenfitifer specified by your application',
    }),
  ),
  is_master_workspace: t.Optional(
    t.Boolean({ example: false, description: 'True if a master workspace' }),
  ),
})
