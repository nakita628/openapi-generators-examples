import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceMultiResponseSchema,
  ResourceResponseSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    describeRoute({
      description:
        'Returns details for specified file/folder id or hash, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
      operationId: 'getResourceInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T09:53:36-07:00',
                    createdAt: '2020-07-28T15:59:23-07:00',
                    createdBy: 'exavaultuser',
                    extension: '',
                    fileCount: 2,
                    hash: '7a2abd9f90ce196hf3f650c612372c0b',
                    name: 'Test',
                    path: '/Test',
                    previewable: false,
                    size: 33415,
                    type: 'dir',
                    updatedAt: '2020-07-29T09:52:47-07:00',
                    uploadDate: '2020-07-28T15:59:23-07:00',
                  },
                  id: 2554051,
                  relationships: {
                    directFile: { data: { id: 101, type: 'directFile' } },
                    notifications: [{ data: { id: 1117, type: 'notification' } }],
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 103, type: 'resource' } },
                    share: { data: { id: 1499, type: 'share' } },
                  },
                  type: 'resource',
                },
                included: [
                  {
                    attributes: {
                      accessDescription: 'Download only',
                      accessMode: { delete: false, download: true, modify: false, upload: false },
                      assets: ['Test'],
                      created: '2020-07-29T08:51:39-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: null,
                      hasNotification: false,
                      hasPassword: false,
                      hash: '17t-eojdhh1j',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-29T09:53:36-07:00',
                      name: 'Test',
                      ownerHash: '17t-eojowf1j-sfh242uj',
                      paths: ['/Test'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'shared_folder',
                    },
                    id: 1499,
                    type: 'share',
                  },
                  {
                    attributes: {
                      accountId: 7,
                      blockUntil: '-001-11-29T16:07:02-07:52',
                      created: '2020-07-29T09:53:12-07:00',
                      isEnabled: true,
                      isIndexEnabled: true,
                      modified: '2020-07-29T09:53:12-07:00',
                      path: '/Test',
                    },
                    id: 101,
                    type: 'directFile',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2020-07-29T20:15:09-07:00',
                      message: null,
                      modified: '2020-07-29T20:15:09-07:00',
                      name: '/Test',
                      path: '/Test',
                      readableDescription: "anybody uploads to '/Test'",
                      readableDescriptionWithoutPath: 'anybody uploads to this folder',
                      recipientEmails: ['exavault@example.com', 'exavault+1@example.com'],
                      recipients: [
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault@example.com',
                          id: 81,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault+1@example.com',
                          id: 83,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                      ],
                      sendEmail: false,
                      type: 'folder',
                      usernames: ['exavaultuser'],
                    },
                    id: 1143,
                    relationships: {
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      resource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'notification',
                  },
                  {
                    attributes: {
                      accessTimestamp: '2020-07-27 19:32:45',
                      accountName: 'exavault',
                      created: '2020-07-24T07:51:12-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2020-07-24T07:51:13-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'master',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124419,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accountName: 'exampleaccount',
                      accountOnboarding: true,
                      allowedIp: null,
                      branding: true,
                      clientId: 1,
                      complexPasswords: false,
                      created: '2019-05-30T20:48:57Z',
                      customDomain: false,
                      customSignature: null,
                      externalDomains: null,
                      maxUsers: 5,
                      modified: '2019-08-27T01:03:41Z',
                      quota: {
                        diskLimit: 37580963840,
                        diskUsed: 24938382543,
                        noticeEnabled: true,
                        noticeThreshold: 90,
                      },
                      secureOnly: false,
                      showReferralLinks: true,
                      status: 1,
                      userCount: 4,
                      welcomeEmailContent:
                        '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                      welcomeEmailSubject: 'ExaVault File Sharing Account',
                    },
                    id: 7,
                    relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                    type: 'account',
                  },
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get Resource Properties',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ resource: Schema.String, include: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources',
    describeRoute({
      description:
        'Create a new empty folder at the specified path. New files can be uploaded via the [/resources/upload](#operation/uploadFile) endpoint.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'addFolder',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T09:53:36-07:00',
                    createdAt: '2020-07-28T15:59:23-07:00',
                    createdBy: 'exavaultuser',
                    extension: '',
                    fileCount: 2,
                    hash: '7a2hhf9f90ce196de3f650c612372c0b',
                    name: 'Test Folder',
                    path: '/Test Folder',
                    previewable: false,
                    size: 33415,
                    type: 'dir',
                    updatedAt: '2020-07-29T10:27:08-07:00',
                    uploadDate: '2020-07-28T15:59:23-07:00',
                  },
                  id: 2554051,
                  relationships: {
                    directFile: { data: { id: 101, type: 'directFile' } },
                    notifications: [{ data: { id: 1117, type: 'notification' } }],
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 103, type: 'resource' } },
                    share: { data: { id: 1499, type: 'share' } },
                  },
                  type: 'resource',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a folder',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the folder to create. Required if **path** is not used',
            }),
          ),
          parentResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource identifier where to create a folder. Required if **path** is not used',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: "Fully-qualified path to the new folder including folder's name",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources',
    describeRoute({
      description:
        'Delete multiple file or folder resourcess. Deleting a folder resource will also delete any resources in that folder.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- It is not possible to un-delete a deleted resource.\n',
      operationId: 'deleteResources',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 200 },
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
        '207': {
          content: {
            'application/json': {
              example: {
                responses: [
                  {
                    data: { id: 2, meta: { path: '/deletefolder' }, type: 'resource' },
                    responseStatus: 200,
                  },
                  {
                    errors: [
                      { code: null, detail: null, meta: { path: '/deletefolder2' }, title: null },
                    ],
                    responseStatus: 404,
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceMultiResponseSchema)),
            },
          },
          description: 'Multi Response',
        },
      },
      summary: 'Delete Resources',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifiers of items to delete.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/compress',
    describeRoute({
      description:
        'Create a zip archive containing the files from given set of paths. Note that this can be a very slow operation if you have indicated many files should be included in the archive.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'compressFiles',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T19:04:09-07:00',
                    createdAt: '2020-07-29T19:04:09-07:00',
                    createdBy: 'exavault',
                    extension: 'zip',
                    fileCount: null,
                    hash: 'b2d987d4ed9dhh28e3a18adafe59107c',
                    name: 'Compress test.zip',
                    path: '/Test/Compress test.zip',
                    previewable: false,
                    size: 33434,
                    type: 'file',
                    updatedAt: '2020-07-29T19:04:09-07:00',
                    uploadDate: '2020-07-29T19:04:09-07:00',
                  },
                  id: 2566609,
                  relationships: {
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 2554051, type: 'resource' } },
                  },
                  type: 'resource',
                },
                responseStatus: 201,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Compress resources',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the zip archive to create. If left blank, current date will be used.',
            }),
          ),
          parentResource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource identifier of the folder where zip archive should be created.',
            }),
          ),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/copy',
    describeRoute({
      description:
        'Copies a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be copied to the \nroot of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'copyResources',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                $: {
                  'x-data': {
                    attributes: {
                      accessedAt: '2020-07-29T12:53:26-07:00',
                      createdAt: '2020-07-29T12:53:26-07:00',
                      createdBy: 'exavault',
                      extension: 'jpg',
                      fileCount: null,
                      hash: 'f573b417707095b017a26d4e5a2e6dd0',
                      name: 'test.jpg',
                      path: '/HomeTest/test.jpg',
                      previewable: false,
                      size: 33415,
                      type: 'file',
                      updatedAt: '2020-07-29T12:53:26-07:00',
                      uploadDate: '2020-07-29T12:53:26-07:00',
                    },
                    id: 2563533,
                    type: 'resource',
                  },
                  'x-meta': { destinationPath: '/HomeTest', path: '/Test/test.jpg' },
                  'x-responseStatus': 200,
                },
                Example: {
                  value: {
                    data: {
                      attributes: {
                        accessedAt: '2011-03-21T00:18:56-07:00',
                        accessedTime: 0,
                        createdAt: '2011-03-21T00:18:56-07:00',
                        createdBy: 'exampleuser',
                        createdTime: 0,
                        extension: 'string',
                        fileCount: 0,
                        hash: 'ec4aa9a91be282666a165899a14f29b1',
                        name: 'examplefolder',
                        path: '/examplefolder',
                        previewable: true,
                        size: 0,
                        type: 'file',
                        updatedAt: '2011-03-21T00:18:56-07:00',
                        updatedTime: 0,
                        uploadDate: '2011-03-21T00:18:56-07:00',
                      },
                      id: 1,
                      relationships: {
                        directFile: { data: { id: 2, type: 'directFile' } },
                        notifications: [{ data: { id: 2, type: 'notification' } }],
                        parentResource: { data: { id: 2, type: 'resource' } },
                        share: { data: { id: 2345, type: 'share' } },
                      },
                      type: 'resource',
                    },
                    meta: { id: 2321 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceCopyMoveSchema)),
            },
          },
          description: 'Successful Operation',
        },
        '207': {
          content: {
            'application/json': {
              example: {
                responses: [
                  {
                    data: {
                      attributes: {
                        accessedAt: '2020-07-29T12:53:26-07:00',
                        createdAt: '2020-07-29T12:53:26-07:00',
                        createdBy: 'exavault',
                        extension: 'jpg',
                        fileCount: null,
                        hash: 'f573b417707095b017a26d4e5a2e6dd0',
                        name: 'test.jpg',
                        path: '/HomeTest/test.jpg',
                        previewable: false,
                        size: 33415,
                        type: 'file',
                        updatedAt: '2020-07-29T12:53:26-07:00',
                        uploadDate: '2020-07-29T12:53:26-07:00',
                      },
                      id: 2563533,
                      type: 'resource',
                    },
                    meta: { destinationPath: '/HomeTest', path: '/Test/test.jpg' },
                    responseStatus: 200,
                  },
                  {
                    errors: [
                      {
                        code: null,
                        detail: null,
                        meta: { destinationPath: '/HomeTest', path: '/Test/test2.jpg' },
                        title: null,
                      },
                    ],
                    responseStatus: 404,
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceMultiResponseSchema)),
            },
          },
          description: 'Multi Response',
        },
      },
      summary: 'Copy resources',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier for folder where items will be copied to.',
          }),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifier(s) of items to be copied to a new location',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/download',
    describeRoute({
      description:
        'Downloads a file from the server. Whenever more than one file is being downloaded, the file are first zipped into  a single file before the download starts, and the resulting zip file is named to match the `downloadArchiveName` parameter.\n\n**NOTE**: Downloading many files at once  may result in a long delay before the API will return a response. You may need to override default timeout values in your API client, or download files individually.',
      operationId: 'download',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Content of the file',
        },
      },
      summary: 'Download a file',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resources[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          downloadArchiveName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/extract',
    describeRoute({
      description:
        'Extract the contents of a zip archive to a specified directory. Note that this can be a very slow operation.\n\n**Notes:**\n- You must have  [modify permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to do this.\n',
      operationId: 'extractFiles',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      accessedAt: '2020-07-29T12:50:38-07:00',
                      accessedTime: 1596052238,
                      createdAt: '2020-07-29T09:52:47-07:00',
                      createdBy: 'exavaultuser',
                      createdTime: 1596041567,
                      extension: 'jpg',
                      fileCount: null,
                      hash: 'f836b417707583b017a26d4e5a2e6dd0',
                      name: 'test.jpg',
                      path: '/exavault/test.jpg',
                      previewable: false,
                      size: 33415,
                      type: 'file',
                      updatedAt: '2020-07-29T19:27:31-07:00',
                      updatedTime: 1596076051,
                      uploadDate: '2020-07-29T09:52:47-07:00',
                    },
                    id: 2559471,
                    relationships: {
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'resource',
                  },
                ],
                responseStatus: 201,
                returnedResults: 1,
                totalResults: 1,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Extract resources',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier for folder files should be extracted to.',
          }),
          resource: Schema.String.annotate({
            description: 'Resource identifier of zip archive to be extracted.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list',
    describeRoute({
      description:
        'Returns a list of files and folders in the account. Use the `resource` query parameter to indicate the folder you wish to search in (which can be /). \n\n**Searching for Files and Folders**\n\nUsing the `name` parameter triggers search mode, which will search the entire directory structure under the provided `resource` for files or folders with names matching the provided `name`. This supports wildcard matching such as:\n\n- \\*Report\\* would find any files or folders with "Report" in the name.\n- Data\\_202?-09-30.xlsx would match items such as "Data\\_2020-09-30.xlsx", "DATA\\_2021-09-30.xlsx", "data\\_2022-09-30.xlsx" etc.\n- sales\\* would find any files or folders starting with the word "Sales"\n- \\*.csv would locate any files ending in ".csv"\n- \\* matches everything within the directory tree starting at your given `resource`\n\nThe search is not case-sensitive. Searching for Clients\\* or clients\\* or CLIENTS\\*, etc. will provide identical results\n\nIf you are using the `name` parameter to run a search, the `type` parameter will be ignored by the server.',
      operationId: 'listResources',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                included: [
                  {
                    attributes: {
                      accessDescription: 'Download only',
                      accessMode: { delete: false, download: true, modify: false, upload: false },
                      assets: ['Test'],
                      created: '2020-07-29T08:51:39-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: null,
                      hasNotification: false,
                      hasPassword: false,
                      hash: '17t-eojdhh1j',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-29T09:53:36-07:00',
                      name: 'Test',
                      ownerHash: '17t-eojowf1j-sfh242uj',
                      paths: ['/Test'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'shared_folder',
                    },
                    id: 1499,
                    type: 'share',
                  },
                  {
                    attributes: {
                      accountId: 7,
                      blockUntil: '-001-11-29T16:07:02-07:52',
                      created: '2020-07-29T09:53:12-07:00',
                      isEnabled: true,
                      isIndexEnabled: true,
                      modified: '2020-07-29T09:53:12-07:00',
                      path: '/Test',
                    },
                    id: 101,
                    type: 'directFile',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2020-07-29T20:15:09-07:00',
                      message: null,
                      modified: '2020-07-29T20:15:09-07:00',
                      name: '/Test',
                      path: '/Test',
                      readableDescription: "anybody uploads to '/Test'",
                      readableDescriptionWithoutPath: 'anybody uploads to this folder',
                      recipientEmails: ['exavault@example.com', 'exavault+1@example.com'],
                      recipients: [
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault@example.com',
                          id: 81,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault+1@example.com',
                          id: 83,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                      ],
                      sendEmail: false,
                      type: 'folder',
                      usernames: ['exavaultuser'],
                    },
                    id: 1143,
                    relationships: {
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      resource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'notification',
                  },
                  {
                    attributes: {
                      accessTimestamp: '2020-07-27 19:32:45',
                      accountName: 'exavault',
                      created: '2020-07-24T07:51:12-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2020-07-24T07:51:13-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'master',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124419,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accountName: 'exampleaccount',
                      accountOnboarding: true,
                      allowedIp: null,
                      branding: true,
                      clientId: 1,
                      complexPasswords: false,
                      created: '2019-05-30T20:48:57Z',
                      customDomain: false,
                      customSignature: null,
                      externalDomains: null,
                      maxUsers: 5,
                      modified: '2019-08-27T01:03:41Z',
                      quota: {
                        diskLimit: 37580963840,
                        diskUsed: 24938382543,
                        noticeEnabled: true,
                        noticeThreshold: 90,
                      },
                      secureOnly: false,
                      showReferralLinks: true,
                      status: 1,
                      userCount: 4,
                      welcomeEmailContent:
                        '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                      welcomeEmailSubject: 'ExaVault File Sharing Account',
                    },
                    id: 7,
                    relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                    type: 'account',
                  },
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                responseStatus: 200,
                returnedResults: 2,
                totalResults: 50,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get a list of all resources',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String,
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['name'] })),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list/:id',
    describeRoute({
      description:
        "Returns a list of files/folders for the parent resource ID. \n\nYou can use this API call to get information about all files and folders at a specified path. By default, the API returns basic metadata on each file/folder. An optional `include` parameter forces the return of additional metadata. As with all API calls, the path should be the full path relative to the user's home directory (e.g. **/myfiles/some_folder**).\n\n**Notes:**\n- Authenticated user should have list permission.\n",
      operationId: 'listResourceContents',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                included: [
                  {
                    attributes: {
                      accessDescription: 'Download only',
                      accessMode: { delete: false, download: true, modify: false, upload: false },
                      assets: ['Test'],
                      created: '2020-07-29T08:51:39-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: null,
                      hasNotification: false,
                      hasPassword: false,
                      hash: '17t-eojdhh1j',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-29T09:53:36-07:00',
                      name: 'Test',
                      ownerHash: '17t-eojowf1j-sfh242uj',
                      paths: ['/Test'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'shared_folder',
                    },
                    id: 1499,
                    type: 'share',
                  },
                  {
                    attributes: {
                      accountId: 7,
                      blockUntil: '-001-11-29T16:07:02-07:52',
                      created: '2020-07-29T09:53:12-07:00',
                      isEnabled: true,
                      isIndexEnabled: true,
                      modified: '2020-07-29T09:53:12-07:00',
                      path: '/Test',
                    },
                    id: 101,
                    type: 'directFile',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2020-07-29T20:15:09-07:00',
                      message: null,
                      modified: '2020-07-29T20:15:09-07:00',
                      name: '/Test',
                      path: '/Test',
                      readableDescription: "anybody uploads to '/Test'",
                      readableDescriptionWithoutPath: 'anybody uploads to this folder',
                      recipientEmails: ['exavault@example.com', 'exavault+1@example.com'],
                      recipients: [
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault@example.com',
                          id: 81,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault+1@example.com',
                          id: 83,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                      ],
                      sendEmail: false,
                      type: 'folder',
                      usernames: ['exavaultuser'],
                    },
                    id: 1143,
                    relationships: {
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      resource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'notification',
                  },
                  {
                    attributes: {
                      accessTimestamp: '2020-07-27 19:32:45',
                      accountName: 'exavault',
                      created: '2020-07-24T07:51:12-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2020-07-24T07:51:13-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'master',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124419,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accountName: 'exampleaccount',
                      accountOnboarding: true,
                      allowedIp: null,
                      branding: true,
                      clientId: 1,
                      complexPasswords: false,
                      created: '2019-05-30T20:48:57Z',
                      customDomain: false,
                      customSignature: null,
                      externalDomains: null,
                      maxUsers: 5,
                      modified: '2019-08-27T01:03:41Z',
                      quota: {
                        diskLimit: 37580963840,
                        diskUsed: 24938382543,
                        noticeEnabled: true,
                        noticeThreshold: 90,
                      },
                      secureOnly: false,
                      showReferralLinks: true,
                      status: 1,
                      userCount: 4,
                      welcomeEmailContent:
                        '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                      welcomeEmailSubject: 'ExaVault File Sharing Account',
                    },
                    id: 7,
                    relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                    type: 'account',
                  },
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                responseStatus: 200,
                returnedResults: 2,
                totalResults: 50,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'List contents of folder',
      tags: ['Resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['name'] })),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/move',
    describeRoute({
      description:
        'Moves a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be moved to the root of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'moveResources',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                $: {
                  'x-data': {
                    attributes: {
                      accessedAt: '2020-07-29T12:53:26-07:00',
                      createdAt: '2020-07-29T12:53:26-07:00',
                      createdBy: 'exavault',
                      extension: 'jpg',
                      fileCount: null,
                      hash: 'f573b417707095b017a26d4e5a2e6dd0',
                      name: 'test.jpg',
                      path: '/HomeTest/test.jpg',
                      previewable: false,
                      size: 33415,
                      type: 'file',
                      updatedAt: '2020-07-29T12:53:26-07:00',
                      uploadDate: '2020-07-29T12:53:26-07:00',
                    },
                    id: 2563533,
                    type: 'resource',
                  },
                  'x-meta': { destinationPath: '/HomeTest', path: '/Test/test.jpg' },
                  'x-responseStatus': 200,
                },
                Example: {
                  value: {
                    data: {
                      attributes: {
                        accessedAt: '2011-03-21T00:18:56-07:00',
                        accessedTime: 0,
                        createdAt: '2011-03-21T00:18:56-07:00',
                        createdBy: 'exampleuser',
                        createdTime: 0,
                        extension: 'string',
                        fileCount: 0,
                        hash: 'ec4aa9a91be282666a165899a14f29b1',
                        name: 'examplefolder',
                        path: '/examplefolder',
                        previewable: true,
                        size: 0,
                        type: 'file',
                        updatedAt: '2011-03-21T00:18:56-07:00',
                        updatedTime: 0,
                        uploadDate: '2011-03-21T00:18:56-07:00',
                      },
                      id: 1,
                      relationships: {
                        directFile: { data: { id: 2, type: 'directFile' } },
                        notifications: [{ data: { id: 2, type: 'notification' } }],
                        parentResource: { data: { id: 2, type: 'resource' } },
                        share: { data: { id: 2345, type: 'share' } },
                      },
                      type: 'resource',
                    },
                    meta: { id: 2321 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceCopyMoveSchema)),
            },
          },
          description: 'Successful Operation',
        },
        '207': {
          content: {
            'application/json': {
              example: {
                responses: [
                  {
                    data: {
                      attributes: {
                        accessedAt: '2020-07-29T12:53:26-07:00',
                        createdAt: '2020-07-29T12:53:26-07:00',
                        createdBy: 'exavault',
                        extension: 'jpg',
                        fileCount: null,
                        hash: 'f573b417707095b017a26d4e5a2e6dd0',
                        name: 'test.jpg',
                        path: '/HomeTest/test.jpg',
                        previewable: false,
                        size: 33415,
                        type: 'file',
                        updatedAt: '2020-07-29T12:53:26-07:00',
                        uploadDate: '2020-07-29T12:53:26-07:00',
                      },
                      id: 2563533,
                      type: 'resource',
                    },
                    meta: { destinationPath: '/HomeTest', path: '/Test/test.jpg' },
                    responseStatus: 200,
                  },
                  {
                    errors: [
                      {
                        code: null,
                        detail: null,
                        meta: { destinationPath: '/HomeTest', path: '/Test/test2.jpg' },
                        title: null,
                      },
                    ],
                    responseStatus: 404,
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceMultiResponseSchema)),
            },
          },
          description: 'Multi Response',
        },
      },
      summary: 'Move resources',
      tags: ['Resources'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier of folder to move files/folders to.',
            jsonSchemaExamples: ['/copyhere'],
          }),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Array containing file/folder paths to move.',
            jsonSchemaExamples: [['/testone.jpg', '/folder']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/preview',
    describeRoute({
      description:
        "Returns a resized image of the specified document for supported file types.\n\nImage data returned is encoded in base64 format and can be viewed using the `<img>` element. \n\n```<img src='data:image/jpeg;base64' + meta.image/>```\n\n**Notes:**\n- Supported files types are `'jpg'`, `'jpeg'`, `'gif'`, `'png'`, `'bmp'`, `'pdf'`, `'psd'`, `'doc'`\n",
      operationId: 'getPreviewImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: { id: 2554101, type: 'resource' },
                meta: {
                  image: 'exampleimagebinary',
                  imageHash: '007e01062d91f9787f87c0cf78472d61',
                  size: 13941,
                },
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(PreviewFileResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Preview a file',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String,
          size: Schema.Literals(['small', 'medium', 'large']),
          width: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          height: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/upload',
    describeRoute({
      description:
        'Uploads a file to a specified path, with optional support for resuming a partially uploaded existing file.\n',
      operationId: 'uploadFile',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T12:50:38-07:00',
                    accessedTime: 1596052238,
                    createdAt: '2020-07-29T09:52:47-07:00',
                    createdBy: 'exavaultuser',
                    createdTime: 1596041567,
                    extension: 'jpg',
                    fileCount: null,
                    hash: 'f836b417707583b017a26d4e5a2e6dd0',
                    name: 'test.jpg',
                    path: '/exavault/test.jpg',
                    previewable: false,
                    size: 33415,
                    type: 'file',
                    updatedAt: '2020-07-29T19:27:31-07:00',
                    updatedTime: 1596076051,
                    uploadDate: '2020-07-29T09:52:47-07:00',
                  },
                  id: 2559471,
                  relationships: {
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 2554051, type: 'resource' } },
                  },
                  type: 'resource',
                },
                included: [],
                responseStatus: 201,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Upload a file',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          fileSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          resume: Schema.String.check(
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
          allowOverwrite: Schema.String.check(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String,
          'ev-access-token': Schema.String,
          offsetbytes: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:id',
    describeRoute({
      description:
        'Returns metadata for specified file/folder path, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
      operationId: 'getResourceInfoById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T09:53:36-07:00',
                    createdAt: '2020-07-28T15:59:23-07:00',
                    createdBy: 'exavaultuser',
                    extension: '',
                    fileCount: 2,
                    hash: '7a2abd9f90ce196hf3f650c612372c0b',
                    name: 'Test',
                    path: '/Test',
                    previewable: false,
                    size: 33415,
                    type: 'dir',
                    updatedAt: '2020-07-29T09:52:47-07:00',
                    uploadDate: '2020-07-28T15:59:23-07:00',
                  },
                  id: 2554051,
                  relationships: {
                    directFile: { data: { id: 101, type: 'directFile' } },
                    notifications: [{ data: { id: 1117, type: 'notification' } }],
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 103, type: 'resource' } },
                    share: { data: { id: 1499, type: 'share' } },
                  },
                  type: 'resource',
                },
                included: [
                  {
                    attributes: {
                      accessDescription: 'Download only',
                      accessMode: { delete: false, download: true, modify: false, upload: false },
                      assets: ['Test'],
                      created: '2020-07-29T08:51:39-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: null,
                      hasNotification: false,
                      hasPassword: false,
                      hash: '17t-eojdhh1j',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-29T09:53:36-07:00',
                      name: 'Test',
                      ownerHash: '17t-eojowf1j-sfh242uj',
                      paths: ['/Test'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'shared_folder',
                    },
                    id: 1499,
                    type: 'share',
                  },
                  {
                    attributes: {
                      accountId: 7,
                      blockUntil: '-001-11-29T16:07:02-07:52',
                      created: '2020-07-29T09:53:12-07:00',
                      isEnabled: true,
                      isIndexEnabled: true,
                      modified: '2020-07-29T09:53:12-07:00',
                      path: '/Test',
                    },
                    id: 101,
                    type: 'directFile',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2020-07-29T20:15:09-07:00',
                      message: null,
                      modified: '2020-07-29T20:15:09-07:00',
                      name: '/Test',
                      path: '/Test',
                      readableDescription: "anybody uploads to '/Test'",
                      readableDescriptionWithoutPath: 'anybody uploads to this folder',
                      recipientEmails: ['exavault@example.com', 'exavault+1@example.com'],
                      recipients: [
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault@example.com',
                          id: 81,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                        {
                          created: '2020-07-29T20:15:09-07:00',
                          email: 'exavault+1@example.com',
                          id: 83,
                          modified: '2020-07-29T20:15:09-07:00',
                          notificationId: 1143,
                        },
                      ],
                      sendEmail: false,
                      type: 'folder',
                      usernames: ['exavaultuser'],
                    },
                    id: 1143,
                    relationships: {
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      resource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'notification',
                  },
                  {
                    attributes: {
                      accessTimestamp: '2020-07-27 19:32:45',
                      accountName: 'exavault',
                      created: '2020-07-24T07:51:12-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2020-07-24T07:51:13-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'master',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124419,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accountName: 'exampleaccount',
                      accountOnboarding: true,
                      allowedIp: null,
                      branding: true,
                      clientId: 1,
                      complexPasswords: false,
                      created: '2019-05-30T20:48:57Z',
                      customDomain: false,
                      customSignature: null,
                      externalDomains: null,
                      maxUsers: 5,
                      modified: '2019-08-27T01:03:41Z',
                      quota: {
                        diskLimit: 37580963840,
                        diskUsed: 24938382543,
                        noticeEnabled: true,
                        noticeThreshold: 90,
                      },
                      secureOnly: false,
                      showReferralLinks: true,
                      status: 1,
                      userCount: 4,
                      welcomeEmailContent:
                        '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                      welcomeEmailSubject: 'ExaVault File Sharing Account',
                    },
                    id: 7,
                    relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                    type: 'account',
                  },
                  {
                    attributes: {
                      accessedAt: '2011-03-21T00:18:56-07:00',
                      createdAt: '2011-03-21T00:18:56-07:00',
                      createdBy: 'exampleuser',
                      extension: 'dir',
                      fileCount: 3,
                      hash: 'ec4aa9a91be282666a165899a14f29b1',
                      name: 'examplefolder',
                      path: '/examplefolder',
                      previewable: false,
                      size: 12321321,
                      updatedAt: '2011-03-21T00:18:56-07:00',
                      uploadDate: '2011-03-21T00:18:56-07:00',
                    },
                    id: 2,
                    relationships: {
                      directFile: { data: { id: 101, type: 'directFile' } },
                      notifications: [{ data: { id: 1117, type: 'notification' } }],
                      ownerAccount: { data: { id: 7, type: 'account' } },
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      parentResource: { data: { id: 103, type: 'resource' } },
                      share: { data: { id: 1499, type: 'share' } },
                    },
                    type: 'resource',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get resource metadata',
      tags: ['Resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:id',
    describeRoute({
      description:
        'Delete a single file or folder resource. Deleting a folder will also delete all of the contents.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- There is no way to un-delete a deleted resource.\n',
      operationId: 'deleteResourceById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 200 },
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Delete a Resource',
      tags: ['Resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:id',
    describeRoute({
      description:
        'Update the specified file or folder resource record\'s "name" parameter. The resource is identified by the numeric resource ID that is passed in as the last segment of the URI.\n',
      operationId: 'updateResourceById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessedAt: '2020-07-29T09:53:36-07:00',
                    createdAt: '2020-07-28T15:59:23-07:00',
                    createdBy: 'exavaultuser',
                    extension: '',
                    fileCount: 2,
                    hash: '7a2hhf9f90ce196de3f650c612372c0b',
                    name: 'Test Folder',
                    path: '/Test Folder',
                    previewable: false,
                    size: 33415,
                    type: 'dir',
                    updatedAt: '2020-07-29T10:27:08-07:00',
                    uploadDate: '2020-07-28T15:59:23-07:00',
                  },
                  id: 2554051,
                  relationships: {
                    directFile: { data: { id: 101, type: 'directFile' } },
                    notifications: [{ data: { id: 1117, type: 'notification' } }],
                    ownerAccount: { data: { id: 7, type: 'account' } },
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    parentResource: { data: { id: 103, type: 'resource' } },
                    share: { data: { id: 1499, type: 'share' } },
                  },
                  type: 'resource',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Rename a resource.',
      tags: ['Resources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-access-token': Schema.String, 'ev-api-key': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new name for the resource (file or folder).',
              jsonSchemaExamples: ['my-renamed-file.txt'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
