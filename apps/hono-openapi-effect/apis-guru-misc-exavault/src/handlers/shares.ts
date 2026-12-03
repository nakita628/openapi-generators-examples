import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccessModeSchema,
  EmptyResponseSchema,
  ShareCollectionResponseSchema,
  ShareResponseSchema,
} from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares',
    describeRoute({
      description:
        "Get a list of shares that you would have access to view through the web interface. You can limit which results are returned by specifying specific types of shares you wish to view, finding things shared with a specific email address, as well as finding shares for specific folder names.\n\n\n**Notes:**\n\n- Authenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- To get share objects with type send, authenticated user's role must be admin or master.",
      operationId: 'listShares',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      accessDescription: 'Receive folder',
                      accessMode: { delete: false, download: false, modify: false, upload: true },
                      assets: ['Receive test'],
                      created: '2020-07-27T23:34:49-07:00',
                      embed: true,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: 413,
                      hasNotification: true,
                      hasPassword: false,
                      hash: '153-3n9ycimh',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-28T09:33:11-07:00',
                      name: 'Receive test',
                      ownerHash: '153-3n9ycimh-99dm0ome',
                      paths: ['/YK tests1/Receive test'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'receive',
                    },
                    id: 1403,
                    relationships: {
                      activity: [{ data: { id: 1719, type: 'shareActivity' } }],
                      notifications: [{ data: { id: 1045, type: 'notification' } }],
                      owner: { data: { id: 7, type: 'user' } },
                      resources: [{ data: { id: 2497089, type: 'resource' } }],
                    },
                    type: 'share',
                  },
                  {
                    attributes: {
                      accessDescription: 'Download only',
                      accessMode: { delete: false, download: true, modify: false, upload: false },
                      assets: ['Logos'],
                      created: '2020-07-27T20:57:33-07:00',
                      embed: false,
                      expiration: null,
                      expired: false,
                      fileDropCreateFolders: false,
                      formId: null,
                      hasNotification: null,
                      hasPassword: false,
                      hash: '14y-69359sgr',
                      inherited: null,
                      messages: [],
                      modified: '2020-07-28T09:33:11-07:00',
                      name: 'Logos',
                      ownerHash: '14y-69359sgr-7tsf6cxx',
                      paths: ['/STest071520/Logos'],
                      public: true,
                      recipients: [],
                      requireEmail: false,
                      resent: null,
                      status: 1,
                      trackingStatus: null,
                      type: 'shared_folder',
                    },
                    id: 1399,
                    relationships: {
                      owner: { data: { id: 7, type: 'user' } },
                      resources: [{ data: { id: 2547033, type: null } }],
                    },
                    type: 'share',
                  },
                ],
                included: [],
                responseStatus: 200,
                returnedResults: 27,
                totalResults: 98,
              },
              schema: resolver(Schema.toStandardSchemaV1(ShareCollectionResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get a list of shares',
      tags: ['Shares'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          scope: Schema.optionalKey(Schema.Literals(['all', 'active', 'currentUser'])),
          sort: Schema.optionalKey(Schema.Literals(['created', '-created'])),
          type: Schema.optionalKey(Schema.Literals(['receive', 'shared_folder', 'send'])),
          include: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer*'] })),
          recipient: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['submitted'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
          search: Schema.optionalKey(Schema.String),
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
    '/shares',
    describeRoute({
      description:
        "Creates a new share object for the given path in your account. We support three types of shares:\n\n  - A **shared folder** allows you to let outside parties access a folder in your account (including any files and nested subfolders) using just a link. Shared folders can be restricted; e.g. with an expiration date, password, download-only, etc. Shared folders are 'live'; if someone makes a change to a file in your shared folder, it will be immediately reflected in your account, and vice-versa.\n  - A file **send** lets you send one or more files via an easy download link. File sends are different than shared folders because file sends are 'point in time' -- the recipient will get the files as you sent them. If you later make a change to the source file, it will not be updated for the recipient.\n  - A **receive** folder lets you receive files into your account. You can either send users a link, or optionally [embed a customized form](/docs/account/05-file-sharing/05-upload-widget) on your website.\n  \n**How to send files from your computer using the API**:\n\nIn order to use the API to send files which are not already stored in your account, you'll need to follow a three-step process:\n\n1. Use the [POST /shares](#operation/addShare) endpoint to set up your send, including password, recipients, expiration, etc. You must include **upload** among the permissions in the `accessMode` and set the `sendingLocalFiles` parameter to **true**. The response that is returned will include a \"meta\" attribute, which contains an **accessToken** attribute. This new access token is valid only for the send.\n2. Use the [POST /resources/upload](#operation/uploadFile) endpoint to upload your files to the send you've created. The \"/\" path represents the root of the share, not your home directory. **You must send the access token that you received from the first step in the `ev-access-token` header**\n3. Use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to indicate that you have finished uploading files to your send. This will trigger the system to remove the **upload** permission from the share and send any invitation emails you set up in the first step of the process. **You must send YOUR access token in the `ev-access-token` header, not the temporary access token**\n\n**Setting the Share Permissions**\n\nOnly 5 different combinations of permissions are valid for the `accessMode` object:\n\n- **Upload Only**: This allows share visitors to upload to a share but do nothing else to the contained files. To use this mode, set `upload` to **true** and all other permissions to **false**\n- **Download Only**: This allows share visitors to download files from a share but do nothing else to the contained files. To use this mode, set `download` to **true** and all other permissions to **false**\n- **Upload and Download**: This allows share visitors to upload new files to the share or download files within the share, but not make any other changes to the share contents. To use this mode, set `upload` and `download` to **true** and set both `modify` and `delete` to **false**\n- **All but Delete**: This allows share visitors to make any changes to the contents of a share except deleting files. To use this mode, set `upload`, `download`, and `modify` to **true** and set `delete` to **false**\n- **Full Access**: This allows share visitors to make any changes to the contents of a share. To use this mode, set all 4 permissions `upload`, `download`, `modify`, and `delete` to **true**\n\nAny other combination of permissions provided as the `accessMode` will be rejected as a bad request.\n\n**Notes:**\n\nAuthenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).",
      operationId: 'addShare',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessDescription: 'Upload only',
                    accessMode: { delete: false, download: false, modify: false, upload: true },
                    created: '2017-04-21T10:53:47Z',
                    embed: true,
                    expiration: null,
                    expired: false,
                    fileDropCreateFolders: false,
                    hasNotification: true,
                    hasPassword: false,
                    hash: 'wgf1-352',
                    inherited: false,
                    messages: [
                      {
                        body: 'You have files available for download.',
                        created: '2017-04-21T10:53:47Z',
                        id: 23,
                        modified: '2017-04-21T10:53:47Z',
                        subject: 'Message subject.',
                      },
                    ],
                    modified: '2017-04-21T10:53:47Z',
                    name: 'Example Share',
                    ownerHash: 'hd1e-3erufo72-fwggk999',
                    paths: ['/example share'],
                    public: true,
                    recipients: [
                      {
                        created: '2017-04-21T10:53:47Z',
                        email: 'recipient@example.com',
                        hash: 'fsesghan',
                        id: 11,
                        received: false,
                        sent: true,
                        type: 'direct',
                      },
                    ],
                    requireEmail: false,
                    resent: null,
                    status: 1,
                    type: 'shared_folder',
                  },
                  id: 10,
                  relationships: {
                    notifications: [
                      { data: { id: 14, type: 'notification' } },
                      { data: { id: 15, type: 'notification' } },
                    ],
                    owner: { data: { id: 12, type: 'user' } },
                    resource: [{ data: null, id: 13, type: 'resource' }],
                  },
                  type: 'share',
                },
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ShareResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Creates a share',
      tags: ['Shares'],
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
          accessMode: Schema.optionalKey(AccessModeSchema),
          embed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this share can be embedded within a web page.',
              jsonSchemaExamples: [false],
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
              jsonSchemaExamples: ['2017-09-25T14:12:10Z'],
            }),
          ),
          fileDropCreateFolders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
              jsonSchemaExamples: [false],
            }),
          ),
          hasNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether delivery receipts should be sent.',
              jsonSchemaExamples: [false],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether someone can visit the share without following a personalized recipient link.',
              jsonSchemaExamples: [true],
            }),
          ),
          messageBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
              jsonSchemaExamples: [null],
            }),
          ),
          messageSubject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
              jsonSchemaExamples: ['Invitation to a shared folder'],
            }),
          ),
          name: Schema.String.annotate({
            description:
              'A name for the share. This will be visible on the page that recipients visit. ',
            jsonSchemaExamples: ['Shared Folder'],
          }),
          notificationEmails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
              jsonSchemaExamples: [['notify@example.com', 'notify2@example.com']],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Set a password for recipients to access the share. All recipients will use the same password.',
              jsonSchemaExamples: [null],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Email address of person you are inviting to the share',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                  }),
                ),
              }),
            ).annotate({
              description:
                'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
            }),
          ),
          requireEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if recipients must provide their email to view the share.',
              jsonSchemaExamples: [false],
            }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
              jsonSchemaExamples: [['/testfolder']],
            }),
          ),
          sendingLocalFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
            }),
          ),
          type: Schema.Literals(['shared_folder', 'receive', 'send']).annotate({
            description: 'The type of share to create. See above for a description of each.',
            jsonSchemaExamples: ['shared_folder'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/complete-send/:id',
    describeRoute({
      description:
        'After uploading the file(s) to be sent, this method will trigger invitation emails and finish the send files setup. If you are not sending files from your own computer in a send, you will not need this step.\n  \n**How to send files from your computer using the API**:\n\nIn order to use the API to send files which are not already stored in your account, you\'ll need to follow a three-step process:\n\n1. Use the [POST /shares](#operation/addShare) endpoint to set up your send, including password, recipients, expiration, etc. You must include **upload** among the permissions in the `accessMode` and set the `sendingLocalFiles` paramter to **true**. The response that is returned will include a "meta" attribute, which contains an **accessToken** attribute. This new access token is valid only for the send.\n2. Use the [POST /resources/upload](#operation/uploadFile) endpoint to upload your files to the send you\'ve created. The "/" path represents the root of the share, not your home directory. **You must send the access token that you received from the first step in the `ev-access-token` header**\n3. Use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to indicate that you have finished uploading files to your send. This will trigger the system to remove the **upload** permission from the share and send any invitation emails you set up in the first step of the process. **You must send YOUR access token in the `ev-access-token` header, not the temporary access token**\n',
      operationId: 'completeDirectSend',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShareResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Complete send files',
      tags: ['Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/shares/:id',
    describeRoute({
      description:
        "Get the details for a specific share entry. You can use the `include` parameter to also get the details of related records, such as the owning user or the resources involved in the share.\n\n**Notes:**\n\n- Authenticated user requires [share permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- To get share objects with type send, authenticated user's role must be admin or master.",
      operationId: 'getShareById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessDescription: 'Upload only',
                    accessMode: { delete: false, download: false, modify: false, upload: true },
                    created: '2017-04-21T10:53:47Z',
                    embed: true,
                    expiration: null,
                    expired: false,
                    fileDropCreateFolders: false,
                    hasNotification: true,
                    hasPassword: false,
                    hash: 'wef1-352',
                    inherited: false,
                    messages: [
                      {
                        body: 'You have files available for download.',
                        created: '2017-04-21T10:53:47Z',
                        id: 23,
                        modified: '2017-04-21T10:53:47Z',
                        subject: 'Message subject.',
                      },
                    ],
                    modified: '2017-04-21T10:53:47Z',
                    name: 'Example Share',
                    ownerHash: 'hd1e-3eerg72-fsxak999',
                    paths: ['/example share'],
                    public: true,
                    recipients: [
                      {
                        created: '2017-04-21T10:53:47Z',
                        email: 'recipient@example.com',
                        hash: 'fethwxan',
                        id: 11,
                        received: false,
                        sent: true,
                        type: 'direct',
                      },
                    ],
                    requireEmail: false,
                    resent: null,
                    status: 1,
                    type: 'shared_folder',
                  },
                  id: 10,
                  relationships: {
                    notifications: [
                      { data: { id: 14, type: 'notification' } },
                      { data: { id: 15, type: 'notification' } },
                    ],
                    owner: { data: { id: 12, type: 'user' } },
                    resources: [{ data: { id: 13, type: 'resource' } }],
                  },
                  type: 'share',
                },
                included: [
                  {
                    attributes: {
                      accessTimestamp: '2019-09-06T11:40:29Z',
                      created: '2019-05-29T20:48:57Z',
                      email: 'user@example.com',
                      expiration: '2020-04-21T10:53:47Z',
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2019-07-27T01:03:41Z',
                      nickname: 'examplenickname',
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
                      status: 0,
                      timeZone: 'UTC',
                      username: 'exampleuser',
                    },
                    id: 12,
                    type: 'user',
                  },
                  {
                    attributes: {
                      accessedAt: '2019-05-29T20:48:57Z',
                      createdAt: '2019-05-29T20:48:57Z',
                      extension: null,
                      fileCount: 1,
                      hash: 'ec4aa9a91er282666a165899a14f29b1',
                      name: 'Shared Folder',
                      path: '/Shared Folder',
                      previewable: false,
                      size: 987,
                      type: 'folder',
                      updatedAt: '2019-05-29T20:48:57Z',
                      uploadDate: '2019-05-29T20:48:57Z',
                    },
                    id: 13,
                    type: 'resource',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2019-05-29T20:48:57Z',
                      message: null,
                      name: 'Shared Folder',
                      path: '/Shared Folder',
                      readableDescription: null,
                      readableDescriptionWithoutPath: null,
                      recipientEmails: ['recipient@example.com'],
                      recipients: [
                        {
                          created: '2019-05-29T20:48:57Z',
                          email: 'recipient@example.com',
                          id: 18,
                          modified: '2019-05-29T20:48:57Z',
                          notificationId: 14,
                        },
                      ],
                      sendEmail: 1,
                      type: 'shared_folder',
                      updated: '2019-05-29T20:48:57Z',
                      usernames: ['notice_user_all'],
                    },
                    id: 14,
                    type: 'notification',
                  },
                  {
                    attributes: {
                      action: 'upload',
                      created: '2019-05-29T20:48:57Z',
                      message: null,
                      name: 'Shared Folder2',
                      path: '/Shared Folder2',
                      readableDescription: null,
                      readableDescriptionWithoutPath: null,
                      recipientEmails: ['recipient@example.com'],
                      recipients: [
                        {
                          created: '2019-05-29T20:48:57Z',
                          email: 'recipient@example.com',
                          id: 18,
                          modified: '2019-05-29T20:48:57Z',
                          notificationId: 14,
                        },
                      ],
                      sendEmail: 1,
                      type: 'shared_folder',
                      updated: '2019-05-29T20:48:57Z',
                      usernames: ['notice_user_all'],
                    },
                    id: 15,
                    type: 'notification',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ShareResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get a share',
      tags: ['Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [23241] }),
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
  .delete(
    '/shares/:id',
    describeRoute({
      description:
        "Deactivate a share. Deactivating a share does not remove the underlying files for **shared_folder** and **receive** share types; it merely removes the access URL. Deleting a **send** share type does remove the associated files, as files that have been sent are only associated with the share, and aren't stored anywhere else in the account.\n\n**Notes:**\n\n- You must have [sharing permissons](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.\n- You must have [admin-level access](/docs/account/04-users/01-admin-users), or you must be the owner of the specified share you wish to delete.",
      operationId: 'deleteShareById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Deactivate a share',
      tags: ['Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [23241] }),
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
          'ev-access-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shares/:id',
    describeRoute({
      description:
        'Change the settings on an active share. Any changes made will affect all users that have access to the share. \n\nWhen updating invitees, pass the `recipients` body paramater with the full list of people who should be included on the share. If you resend the list without an existing recipient, they will be removed from the share.\n\n**Setting the Share Permissions**\n\nOnly 5 different combinations of permissions are valid for the `accessMode` object:\n\n- **Upload Only**: This allows share visitors to upload to a share but do nothing else to the contained files. To use this mode, set `upload` to **true** and all other permissions to **false**\n- **Download Only**: This allows share visitors to download files from a share but do nothing else to the contained files. To use this mode, set `download` to **true** and all other permissions to **false**\n- **Upload and Download**: This allows share visitors to upload new files to the share or download files within the share, but not make any other changes to the share contents. To use this mode, set `upload` and `download` to **true** and set both `modify` and `delete` to **false**\n- **All but Delete**: This allows share visitors to make any changes to the contents of a share except deleting files. To use this mode, set `upload`, `download`, and `modify` to **true** and set `delete` to **false**\n- **Full Access**: This allows share visitors to make any changes to the contents of a share. To use this mode, set all 4 permissions `upload`, `download`, `modify`, and `delete` to **true**\n\nAny other combination of permissions provided as the `accessMode` will be rejected as a bad request.\n\n**Notes:**\n\n  - Authenticated user should be the owner of the specified share.',
      operationId: 'updateShareById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessDescription: 'Upload only',
                    accessMode: { delete: false, download: false, modify: false, upload: true },
                    created: '2017-04-21T10:53:47Z',
                    embed: true,
                    expiration: null,
                    expired: false,
                    fileDropCreateFolders: false,
                    hasNotification: true,
                    hasPassword: false,
                    hash: 'wgf1-352',
                    inherited: false,
                    messages: [
                      {
                        body: 'You have files available for download.',
                        created: '2017-04-21T10:53:47Z',
                        id: 23,
                        modified: '2017-04-21T10:53:47Z',
                        subject: 'Message subject.',
                      },
                    ],
                    modified: '2017-04-21T10:53:47Z',
                    name: 'Example Share',
                    ownerHash: 'hd1e-3erufo72-fwggk999',
                    paths: ['/example share'],
                    public: true,
                    recipients: [
                      {
                        created: '2017-04-21T10:53:47Z',
                        email: 'recipient@example.com',
                        hash: 'fsesghan',
                        id: 11,
                        received: false,
                        sent: true,
                        type: 'direct',
                      },
                    ],
                    requireEmail: false,
                    resent: null,
                    status: 1,
                    type: 'shared_folder',
                  },
                  id: 10,
                  relationships: {
                    notifications: [
                      { data: { id: 14, type: 'notification' } },
                      { data: { id: 15, type: 'notification' } },
                    ],
                    owner: { data: { id: 12, type: 'user' } },
                    resources: [{ data: { id: 13, type: 'resource' } }],
                  },
                  type: 'share',
                },
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(ShareResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a share',
      tags: ['Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [23241] }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessMode: Schema.optionalKey(AccessModeSchema),
          embed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the share can be embedded in another web page.',
              jsonSchemaExamples: [false],
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'New expiration date and time for the share',
              jsonSchemaExamples: ['2017-09-25T14:12:10Z'],
            }),
          ),
          fileDropCreateFolders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
              jsonSchemaExamples: [false],
            }),
          ),
          hasNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether delivery receipts should be sent for this share.',
              jsonSchemaExamples: [false],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether people can visit the share without following a link from an invitation email',
              jsonSchemaExamples: [true],
            }),
          ),
          messageBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
              jsonSchemaExamples: [null],
            }),
          ),
          messageSubject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
              jsonSchemaExamples: ['Invitation to a shared folder'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the share.',
              jsonSchemaExamples: ['Shared Folder'],
            }),
          ),
          notificationEmails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
              jsonSchemaExamples: [['notify@example.com', 'notify2@example.com']],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New password for the share. To leave the password unchanged, do not send this parameter.',
              jsonSchemaExamples: [null],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Email address of person you are inviting to the share',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
                  }),
                ),
              }),
            ).annotate({
              description:
                'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
            }),
          ),
          requireEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether visitors to the share will be required to enter their email in order to access the share.',
              jsonSchemaExamples: [false],
            }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
              jsonSchemaExamples: [['/testfolder']],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'New status for the share. You can set an active share to inactive by setting the status to **0**',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
