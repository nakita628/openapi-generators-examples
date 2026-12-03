import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    describeRoute({
      deprecated: false,
      description: 'List all the installed plugins',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing the identifiers of the installed plugins',
                example: [
                  'explorer.js',
                  'authorization',
                  'connectivity-checks',
                  'dicom-web',
                  'gdcm',
                  'indexer',
                  'mysql-index',
                  'mysql-storage',
                  'neuro',
                  'odbc-index',
                  'odbc-storage',
                  'postgresql-index',
                  'postgresql-storage',
                  'serve-folders',
                  'stone-rtviewer',
                  'stone-webviewer',
                  'tcia',
                  'transfers',
                  'web-viewer',
                  'worklists',
                  'wsi',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List plugins',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/explorer.js',
    describeRoute({
      deprecated: false,
      description:
        'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              examples: {},
              schema: { description: 'The JavaScript extensions' },
            },
          },
          description: '',
        },
      },
      summary: 'JavaScript extensions to Orthanc Explorer',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get system information about the plugin whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing information about the plugin',
                example: {
                  Description:
                    'Implementation of DICOMweb (QIDO-RS, STOW-RS and WADO-RS) and WADO-URI.',
                  ExtendsOrthancExplorer: true,
                  ID: 'dicom-web',
                  RootUri: '../dicom-web/app/client/index.html',
                  Version: '1.7',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get plugin',
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
