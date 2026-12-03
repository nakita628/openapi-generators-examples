import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeviceProfileSchema, DeviceProfileInfoSchema, ProblemDetailsSchema } from '../components'

export const dlnaHandler = new Hono()
  .get(
    '/Dlna/ProfileInfos',
    describeRoute({
      operationId: 'GetProfileInfos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceProfileInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceProfileInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeviceProfileInfoSchema))),
            },
          },
          description: 'Device profile infos returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get profile infos.',
      tags: ['Dlna'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles',
    describeRoute({
      operationId: 'CreateProfile',
      responses: {
        '204': { description: 'Device profile created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a profile.',
      tags: ['Dlna'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeviceProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/Profiles/Default',
    describeRoute({
      operationId: 'GetDefaultProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
          },
          description: 'Default device profile returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the default profile.',
      tags: ['Dlna'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/Profiles/:profileId',
    describeRoute({
      operationId: 'GetProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceProfileSchema)),
            },
          },
          description: 'Device profile returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device profile not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a single profile.',
      tags: ['Dlna'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    describeRoute({
      operationId: 'UpdateProfile',
      responses: {
        '204': { description: 'Device profile updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device profile not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a profile.',
      tags: ['Dlna'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile id.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeviceProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    describeRoute({
      operationId: 'DeleteProfile',
      responses: {
        '204': { description: 'Device profile deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Device profile not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a profile.',
      tags: ['Dlna'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    describeRoute({
      operationId: 'GetIcon',
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Request processed.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets a server icon.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileName: Schema.String.annotate({ description: 'The icon filename.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    describeRoute({
      operationId: 'GetConnectionManager',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    describeRoute({
      operationId: 'GetConnectionManager_2',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    describeRoute({
      operationId: 'GetConnectionManager_3',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    describeRoute({
      operationId: 'ProcessConnectionManagerControlRequest',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Request processed.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Process a connection manager control request.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    describeRoute({
      operationId: 'GetContentDirectory',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna content directory returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna content directory xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    describeRoute({
      operationId: 'GetContentDirectory_2',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna content directory returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna content directory xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    describeRoute({
      operationId: 'GetContentDirectory_3',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna content directory returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna content directory xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    describeRoute({
      operationId: 'ProcessContentDirectoryControlRequest',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Request processed.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Process a content directory control request.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    describeRoute({
      operationId: 'GetMediaReceiverRegistrar',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    describeRoute({
      operationId: 'ProcessMediaReceiverRegistrarControlRequest',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Request processed.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Process a media receiver registrar control request.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    describeRoute({
      operationId: 'GetMediaReceiverRegistrar_2',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    describeRoute({
      operationId: 'GetMediaReceiverRegistrar_3',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dlna media receiver registrar xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets Dlna media receiver registrar xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    describeRoute({
      operationId: 'GetDescriptionXml',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Description xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Get Description Xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    describeRoute({
      operationId: 'GetDescriptionXml_2',
      responses: {
        '200': {
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Description xml returned.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Get Description Xml.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    describeRoute({
      operationId: 'GetIconId',
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Request processed.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found.',
        },
        '503': { description: 'DLNA is disabled.' },
      },
      summary: 'Gets a server icon.',
      tags: ['DlnaServer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.String.annotate({ description: 'Server UUID.' }),
          fileName: Schema.String.annotate({ description: 'The icon filename.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
