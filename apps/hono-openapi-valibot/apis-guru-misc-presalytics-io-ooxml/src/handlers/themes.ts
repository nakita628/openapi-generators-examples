import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
  ThemeBackgroundFillsSchema,
  ThemeColorsSchema,
  ThemeCustomColorsSchema,
  ThemeEffectMapSchema,
  ThemeFillsSchema,
  ThemeFontsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeThemesSchema,
  ThemeThemesDetailsSchema,
} from '../components'

export const themesHandler = new Hono()
  .get(
    '/Themes/BackgroundFills/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a BackgroundFills object by its primary key (id)',
      operationId: 'themes_backgroundfills_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeBackgroundFillsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'BackgroundFills: Get by Id',
      tags: ['Themes/BackgroundFills'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Theme and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'theme_themes_childobjects_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChildObjectsSchema)) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Forbidden',
        },
      },
      summary: 'Theme: Get Dependent Objects Tree',
      tags: ['Themes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Colors/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Colors object by its primary key (id)',
      operationId: 'themes_colors_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeColorsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Colors: Get by Id',
      tags: ['Themes/Colors'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/CustomColors/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a CustomColors object by its primary key (id)',
      operationId: 'themes_customcolors_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeCustomColorsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'CustomColors: Get by Id',
      tags: ['Themes/CustomColors'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'theme_themes_details_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeThemesDetailsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Theme: Get Details',
      tags: ['Themes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/EffectMap/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a EffectMap object by its primary key (id)',
      operationId: 'themes_effectmap_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeEffectMapSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectMap: Get by Id',
      tags: ['Themes/EffectMap'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Fills/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Fills object by its primary key (id)',
      operationId: 'themes_fills_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeFillsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Fills: Get by Id',
      tags: ['Themes/Fills'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Fonts/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Fonts object by its primary key (id)',
      operationId: 'themes_fonts_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeFontsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Fonts: Get by Id',
      tags: ['Themes/Fonts'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Intensity',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the Intensity type. Use the Id from oneof the returned elements on to make changes to elements in the Themes object space.',
      operationId: 'themes_intensity_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ThemeIntensitySchema)) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Intensity: List All Possible Types',
      tags: ['Themes/Intensity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Intensity/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'themes_intensity_typeid_get_type_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeIntensitySchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Intensity: Get By Type Id',
      tags: ['Themes/Intensity'],
    }),
    validator(
      'param',
      v.object({
        type_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Intensity/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Intensity object by its primary key (id)',
      operationId: 'themes_intensity_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeIntensitySchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Intensity: Get by Id',
      tags: ['Themes/Intensity'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/LineMap/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a LineMap object by its primary key (id)',
      operationId: 'themes_linemap_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeLineMapSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineMap: Get by Id',
      tags: ['Themes/LineMap'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Theme object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Theme objects.',
      operationId: 'theme_themes_openofficexml_get_id_updated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OoxmlDTOSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Get Underlying Xml',
      tags: ['Themes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        updated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Themes/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Directly eidt the underlying xml of a Theme object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Theme objects.',
      operationId: 'theme_themes_openofficexml_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Modify Underlying Xml',
      tags: ['Themes'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Svg/:id',
    describeRoute({
      description:
        'This endpoint is helpful for rending this Theme as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'theme_themes_svg_get_id_use_cache',
      responses: {
        '200': {
          content: {
            'image/svg+xml': {
              schema: resolver(v.pipe(v.file(), v.description('The file byte stream.'))),
            },
          },
          description: 'Returns an svg formatted-image of this object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Get Svg file',
      tags: ['Themes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        use_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Themes object by its primary key (id)',
      operationId: 'theme_themes_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThemeThemesSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Themes: Get by Id',
      tags: ['Themes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An Id of the respository DTO elemennt'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
