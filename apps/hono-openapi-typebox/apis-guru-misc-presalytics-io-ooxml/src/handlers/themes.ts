import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const themesHandler = new Hono()
  .get(
    '/Themes/BackgroundFills/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a BackgroundFills object by its primary key (id)',
      operationId: 'themes_backgroundfills_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThemeBackgroundFillsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'BackgroundFills: Get by Id',
      tags: ['Themes/BackgroundFills'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChildObjectsSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Theme: Get Dependent Objects Tree',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Colors/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Colors object by its primary key (id)',
      operationId: 'themes_colors_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeColorsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Colors: Get by Id',
      tags: ['Themes/Colors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeCustomColorsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'CustomColors: Get by Id',
      tags: ['Themes/CustomColors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'theme_themes_details_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeThemesDetailsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Theme: Get Details',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeEffectMapSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectMap: Get by Id',
      tags: ['Themes/EffectMap'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Fills/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Fills object by its primary key (id)',
      operationId: 'themes_fills_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeFillsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Fills: Get by Id',
      tags: ['Themes/Fills'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Themes/Fonts/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Fonts object by its primary key (id)',
      operationId: 'themes_fonts_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeFontsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Fonts: Get by Id',
      tags: ['Themes/Fonts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ThemeIntensitySchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeIntensitySchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          type_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeIntensitySchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeLineMapSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineMap: Get by Id',
      tags: ['Themes/LineMap'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OoxmlDTOSchema)) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Get Underlying Xml',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Modify Underlying Xml',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(OoxmlDTOSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'The file byte stream.' })),
              ),
            },
          },
          description: 'Returns an svg formatted-image of this object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Theme: Get Svg file',
      tags: ['Themes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          use_cache: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThemeThemesSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Themes: Get by Id',
      tags: ['Themes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
