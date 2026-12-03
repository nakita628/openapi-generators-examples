import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
  SlideConnectorSchema,
  SlideConnectorDetailsSchema,
} from '../components'

export const connectionShapesHandler = new Hono()
  .get(
    '/ConnectionShapes/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'slides_connectionshapes_childobjects_get_id',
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
      summary: 'Slides: Get Dependent Objects Tree',
      tags: ['ConnectionShapes'],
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
    '/ConnectionShapes/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'slides_connectionshapes_details_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SlideConnectorDetailsSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Slides: Get Details',
      tags: ['ConnectionShapes'],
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
    '/ConnectionShapes/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
      operationId: 'slides_connectionshapes_openofficexml_get_id_updated',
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
      summary: 'Slides: Get Underlying Xml',
      tags: ['ConnectionShapes'],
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
    '/ConnectionShapes/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
      operationId: 'slides_connectionshapes_openofficexml_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Slides: Modify Underlying Xml',
      tags: ['ConnectionShapes'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ConnectionShapes/Svg/:id',
    describeRoute({
      description:
        'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'slides_connectionshapes_svg_get_id_use_cache',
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
      summary: 'Slides: Get Svg file',
      tags: ['ConnectionShapes'],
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
    '/ConnectionShapes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ConnectionShapes object by its primary key (id)',
      operationId: 'slides_connectionshapes_get_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SlideConnectorSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ConnectionShapes: Get by Id',
      tags: ['ConnectionShapes'],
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
