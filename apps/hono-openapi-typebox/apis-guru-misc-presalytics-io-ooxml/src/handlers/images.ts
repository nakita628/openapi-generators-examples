import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
  SharedPicturesSchema,
  SharedPicturesDetailsSchema,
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

export const imagesHandler = new Hono()
  .get(
    '/Images/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Shared and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'shared_images_childobjects_get_id',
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
      summary: 'Shared: Get Dependent Objects Tree',
      tags: ['Images'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'shared_images_details_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SharedPicturesDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Shared: Get Details',
      tags: ['Images'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Images/GetImage/:Id',
    describeRoute({
      description: 'Download Images extracted from Ooxml Documents',
      operationId: 'shared_images_getimage_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '504': { description: 'Server Error' },
      },
      summary: 'Image: Download Image',
      tags: ['Images'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ Id: Type.String({ format: 'uuid', description: 'The Image Id' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Shared object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Shared objects.',
      operationId: 'shared_images_openofficexml_get_id_updated',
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
      summary: 'Shared: Get Underlying Xml',
      tags: ['Images'],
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
    '/Images/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Directly eidt the underlying xml of a Shared object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Shared objects.',
      operationId: 'shared_images_openofficexml_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Shared: Modify Underlying Xml',
      tags: ['Images'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(OoxmlDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Svg/:id',
    describeRoute({
      description:
        'This endpoint is helpful for rending this Shared as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'shared_images_svg_get_id_use_cache',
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
      summary: 'Shared: Get Svg file',
      tags: ['Images'],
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
    '/Images/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Images object by its primary key (id)',
      operationId: 'shared_images_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SharedPicturesSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Images: Get by Id',
      tags: ['Images'],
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
