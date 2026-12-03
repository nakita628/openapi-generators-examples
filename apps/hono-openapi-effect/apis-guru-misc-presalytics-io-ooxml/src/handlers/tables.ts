import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ProblemDetailsSchema,
  TableBordersSchema,
  TableCellsSchema,
  TableColumnsSchema,
  TableRowsSchema,
  TableTableDataDTOSchema,
  TableTablesSchema,
  TableTablesDetailsSchema,
} from '../components'

export const tablesHandler = new Hono()
  .get(
    '/Tables/Borders/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Borders object by its primary key (id)',
      operationId: 'tables_borders_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableBordersSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Borders: Get by Id',
      tags: ['Tables/Borders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/Cells/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Cells object by its primary key (id)',
      operationId: 'tables_cells_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableCellsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Cells: Get by Id',
      tags: ['Tables/Cells'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this Table and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'tables_tables_childobjects_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Tables: Get Dependent Objects Tree',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/Columns/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
      operationId: 'tables_columns_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableColumnsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Columns: Get by Id',
      tags: ['Tables/Columns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/Details/:id',
    describeRoute({
      description: 'Returns object metadata and information about relative dependent objects ',
      operationId: 'tables_tables_details_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableTablesDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Tables: Get Details',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Table object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Table objects.',
      operationId: 'tables_tables_openofficexml_get_id_updated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OoxmlDTOSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Tables: Get Underlying Xml',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updated: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Tables/OpenOfficeXml/:id',
    describeRoute({
      description:
        'Directly eidt the underlying xml of a Table object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Table objects.',
      operationId: 'tables_tables_openofficexml_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Tables: Modify Underlying Xml',
      tags: ['Tables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OoxmlDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/Rows/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
      operationId: 'tables_rows_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableRowsSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Rows: Get by Id',
      tags: ['Tables/Rows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/Svg/:id',
    describeRoute({
      description:
        'This endpoint is helpful for rending this Table as an svg or image object that can then be rendered in a story, dashboard or website.',
      operationId: 'tables_tables_svg_get_id_use_cache',
      responses: {
        '200': {
          content: {
            'image/svg+xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The file byte stream.' }),
                ),
              ),
            },
          },
          description: 'Returns an svg formatted-image of this object.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Tables: Get Svg file',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          use_cache: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/TableUpdate/:id',
    describeRoute({
      description:
        'Gets a TabletDataDTO object, usually used for downstream updates to table content',
      operationId: 'tables_tables_tableupdate_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableTableDataDTOSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Table: Get Table Data',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Tables/TableUpdate/:id',
    describeRoute({
      description:
        'Simplifies table update by allowing users to supply strings to table cells  via TableDataDTO',
      operationId: 'tables_tables_tableupdate_put_id',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Tables: Update Table Data',
      tags: ['Tables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TableTableDataDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tables/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Tables object by its primary key (id)',
      operationId: 'tables_tables_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableTablesSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Tables: Get by Id',
      tags: ['Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'An Id of the respository DTO elemennt',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
