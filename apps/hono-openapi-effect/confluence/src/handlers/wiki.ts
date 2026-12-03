import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountIdSchema,
  AccountIdEmailRecordSchema,
  AccountIdEmailRecordArraySchema,
  AsyncIdSchema,
  AsyncIdArraySchema,
  AuditRecordSchema,
  AuditRecordArraySchema,
  AuditRecordCreateSchema,
  AvailableContentStatesSchema,
  BlueprintTemplateArraySchema,
  ConnectModulesSchema,
  AttachmentPropertiesUpdateBodySchema,
  ContentSchema,
  ContentArraySchema,
  ContentBlueprintDraftSchema,
  AsyncContentBodySchema,
  AsyncContentBodyArraySchema,
  ContentBodySchema,
  ContentBodyCreateSchema,
  ContentChildrenSchema,
  ContentIdSchema,
  ContentRestrictionSchema,
  ContentRestrictionArraySchema,
  ContentRestrictionAddOrUpdateArraySchema,
  ContentStateSchema,
  ContentStateRestInputSchema,
  ContentStateResponseSchema,
  ContentStateSettingsSchema,
  ContentTemplateSchema,
  ContentTemplateArraySchema,
  ContentTemplateCreateSchema,
  ContentTemplateUpdateSchema,
  BulkContentBodyConversionInputSchema,
  CopyPageHierarchyRequestSchema,
  CopyPageRequestSchema,
  DynamicModulesErrorMessageSchema,
  GenericLinksSchema,
  GroupSchema,
  GroupArrayWithLinksSchema,
  GroupNameSchema,
  LabelArraySchema,
  LabelDetailsSchema,
  LabelCreateSchema,
  LabelCreateArraySchema,
  LongTaskSchema,
  LookAndFeelSchema,
  LookAndFeelWithLinksSchema,
  LookAndFeelSelectionSchema,
  LookAndFeelSettingsSchema,
  LongTaskStatusArraySchema,
  LongTaskStatusWithLinksSchema,
  MacroInstanceSchema,
  BulkUserLookupArraySchema,
  RelationSchema,
  RelationArraySchema,
  RetentionPeriodSchema,
  SearchPageResponseSearchResultSchema,
  SpaceSchema,
  SpaceCreateSchema,
  SpaceUpdateSchema,
  SpaceSettingsSchema,
  SpaceSettingsUpdateSchema,
  SpaceWatchArraySchema,
  SystemInfoEntitySchema,
  ThemeSchema,
  ThemeArraySchema,
  ThemeUpdateSchema,
  UserSchema,
  UserAnonymousSchema,
  UserArraySchema,
  UserPropertySchema,
  UserPropertyKeyArraySchema,
  UserPropertyCreateSchema,
  UserPropertyUpdateSchema,
  UserWatchSchema,
  VersionSchema,
  VersionRestoreSchema,
  WatchArraySchema,
  SpacePermissionV2Schema,
  SpacePermissionRequestSchema,
  SpacePermissionCustomContentSchema,
  ContentPermissionRequestSchema,
  PermissionCheckResponseSchema,
} from '../components'

export const wikiHandler = new Hono()
  .get(
    '/wiki/rest/api/audit',
    describeRoute({
      tags: ['Audit'],
      summary: 'Get audit records',
      description:
        "Returns all records in the audit log, optionally for a certain date range.\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getAuditRecords',
      responses: {
        '200': {
          description: 'Returned if the requested records are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditRecordArraySchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the audit\nlog.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/audit',
    describeRoute({
      tags: ['Audit'],
      summary: 'Create audit record',
      description:
        "Creates a record in the audit log.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'createAuditRecord',
      responses: {
        '200': {
          description: 'Returned if the record is created in the audit log.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuditRecordSchema)) },
          },
        },
        '400': {
          description: 'Returned if the `remoteAddress` property is not specified.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
      },
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['read:audit-log:confluence', 'write:audit-log:confluence'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(AuditRecordCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/audit/export',
    describeRoute({
      tags: ['Audit'],
      summary: 'Export audit records',
      description:
        "Exports audit records as a CSV file or ZIP file.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'exportAuditRecords',
      responses: {
        '200': {
          description: 'Returned if the requested export of the audit records is returned.',
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the audit\nlog.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          format: Schema.Literals(['csv', 'zip']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('csv')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/audit/retention',
    describeRoute({
      tags: ['Audit'],
      summary: 'Get retention period',
      description:
        "Returns the retention period for records in the audit log. The retention\nperiod is how long an audit record is kept for, from creation date until\nit is deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getRetentionPeriod',
      responses: {
        '200': {
          description: 'Returned if the requested retention period is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPeriodSchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the audit\nlog.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/audit/retention',
    describeRoute({
      tags: ['Audit'],
      summary: 'Set retention period',
      description:
        "Sets the retention period for records in the audit log. The retention period\ncan be set to a maximum of 1 year.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'setRetentionPeriod',
      responses: {
        '200': {
          description: 'Returned if the retention period is updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetentionPeriodSchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the audit\nlog.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:audit-log:confluence'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(RetentionPeriodSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/audit/since',
    describeRoute({
      tags: ['Audit'],
      summary: 'Get audit records for time period',
      description:
        "Returns records from the audit log, for a time period back from the current\ndate. For example, you can use this method to get the last 3 months of records.\n\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getAuditRecordsForTimePeriod',
      responses: {
        '200': {
          description: 'Returned if the requested records are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditRecordArraySchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the audit\nlog.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(3n))),
          units: Schema.Literals([
            'NANOS',
            'MICROS',
            'MILLIS',
            'SECONDS',
            'MINUTES',
            'HOURS',
            'HALF_DAYS',
            'DAYS',
            'WEEKS',
            'MONTHS',
            'YEARS',
            'DECADES',
            'CENTURIES',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('MONTHS'))),
          searchString: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/archive',
    describeRoute({
      tags: ['Content'],
      summary: 'Archive pages',
      description:
        "Archives a list of pages. The pages to be archived are specified as a list of content IDs.\nThis API accepts the archival request and returns a task ID.\nThe archival process happens asynchronously.\nUse the /longtask/<taskId> REST API to get the copy task status.\n\nEach content ID needs to resolve to page objects that are not already in an archived state.\nThe content IDs need not belong to the same space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Archive' permission for each of the pages in the corresponding space it belongs to.",
      operationId: 'archivePages',
      responses: {
        '202': {
          description: 'Returned if the archive request has been submitted.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LongTaskSchema)) },
          },
        },
        '400': {
          description:
            'Returned if:\n- there is an archival job already running for the tenant.\n- the number of pages to archive is larger than the limit of 300.\n- any of the content IDs specified in the array do not resolve to pages.\n- any of the specified pages are already archived.\n- the request is coming from a free edition tenant.\n- the request is coming from a non premium edition tenant with more than 1 page ID\n  in the archive request.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'The `id` of the page to be archived.' }),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    describeRoute({
      tags: ['Content'],
      summary: 'Publish shared draft',
      description:
        "Publishes a shared draft of a page created from a blueprint.\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
      operationId: 'publishSharedDraft',
      responses: {
        '200': {
          description: 'Returned if the draft was successfully published.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentSchema)) },
          },
        },
        '400': {
          description:
            'Returned if a title is not specified or a page with the\ntitle already exists.',
          content: {},
        },
        '409': { description: 'Returned if the version is not set to 1.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ draftId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('draft'))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentBlueprintDraftSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    describeRoute({
      tags: ['Content'],
      summary: 'Publish legacy draft',
      description:
        "Publishes a legacy draft of a page created from a blueprint. Legacy drafts\nwill eventually be removed in favor of shared drafts. For now, this method\nworks the same as [Publish shared draft](#api-content-blueprint-instance-draftId-put).\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
      operationId: 'publishLegacyDraft',
      responses: {
        '200': {
          description: 'Returned if the draft was successfully published.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentSchema)) },
          },
        },
        '400': {
          description:
            'Returned if a title is not specified or a page with the\ntitle already exists.',
          content: {},
        },
        '409': { description: 'Returned if the version is not set to 1.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ draftId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('draft'))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentBlueprintDraftSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/search',
    describeRoute({
      tags: ['Content'],
      summary: 'Search content by CQL',
      description:
        'Returns the list of content that matches a Confluence Query Language\n(CQL) query. For information on CQL, see:\n[Advanced searching using CQL](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nExample initial call:\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site (\'Can use\' global permission).\nOnly content that the user has permission to view will be returned.',
      operationId: 'searchContentByCQL',
      responses: {
        '200': {
          description: 'Returned if the requested list of content is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentArraySchema)) },
          },
        },
        '400': { description: 'Returned if the CQL is invalid or missing.', content: {} },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['search:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          cqlcontext: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    describeRoute({
      tags: ['Experimental'],
      summary: 'Delete page tree',
      description:
        'Moves a pagetree rooted at a page to the space\'s trash:\n\n- If the content\'s type is `page` and its status is `current`, it will be trashed including\nall its descendants.\n- For every other combination of content type and status, this API is not supported.\n\nThis API accepts the pageTree delete request and returns a task ID.\nThe delete process happens asynchronously.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the `/longtask/<taskId>` REST API to get the copy task status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n\'Delete\' permission for the space that the content is in.',
      operationId: 'deletePageTree',
      responses: {
        '202': {
          description:
            'Returned if the request to trash content and all its current page descendants, is successfully accepted.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LongTaskSchema)) },
          },
        },
        '400': {
          description:
            "Returned if the content id is invalid or id does not represents a 'CURRENT' page.",
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user can not delete the content with specified id.',
          content: {},
        },
        '404': {
          description:
            "Returned if;\n\n- There is no content with the given ID.\n- The requesting user does not have permission to trash the content or any of it's descendant pages.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    describeRoute({
      tags: ['Content - children and descendants'],
      summary: 'Move a page to a new location relative to a target page',
      description:
        'Move a page to a new location relative to a target page:\n\n* `before` - move the page under the same parent as the target, before the target in the list of children\n* `after` - move the page under the same parent as the target, after the target in the list of children\n* `append` - move the page to be a child of the target\n\nCaution: This API can move pages to the top level of a space. Top-level pages are difficult to find in the UI\nbecause they do not show up in the page tree display. To avoid this, never use `before` or `after` positions\nwhen the `targetId` is a top-level page.',
      operationId: 'movePage',
      responses: {
        '200': {
          description: 'Page was successfully moved',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ pageId: Schema.optionalKey(ContentIdSchema) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- A page already exists in the target space with the same name.\n  User is advised to rename page before moving.\n- The move would create a parent-child loop (page becomes a descendant and ancestor of itself)\n- The page has permission restrictions that the user does not have permission to create in the target space.\n  User is advised to remove restrictions before moving.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- User does not have permission to remove page from current space\n- User does not have permission to create a page in target space',
          content: {},
        },
        '404': {
          description: 'Returned if;\n\n- The id or targetId refer to non-existent pages',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageId: Schema.String,
          position: Schema.Literals(['before', 'after', 'append']),
          targetId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    describeRoute({
      tags: ['Content - attachments'],
      summary: 'Create or update attachment',
      description:
        "Adds an attachment to a piece of content. If the attachment already exists\nfor the content, then the attachment is updated (i.e. a new version of the\nattachment is created).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a piece of\ncontent (id='123') with a comment and `minorEdits`=true. If the 'example.txt'\nfile already exists, it will update it with a new version of the attachment.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X PUT \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
      operationId: 'createOrUpdateAttachments',
      responses: {
        '200': {
          description: 'Returned if the attachments were added to the content.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentArraySchema)) },
          },
        },
        '403': {
          description:
            'Returned if;\n\n- Attachments are disabled.\n- The calling user does not have permission to add attachments to the\ncontent.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- The requested content is not found.\n- The user does not have permission to view it.\n- The attachment exceeds the maximum configured attachment size.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['current', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
          comment: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            }),
          ),
          minorEdit: Schema.instanceOf(File).annotate({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    describeRoute({
      tags: ['Content - attachments'],
      summary: 'Create attachment',
      description:
        "Adds an attachment to a piece of content. This method only adds a new\nattachment. If you want to update an existing attachment, use\n[Create or update attachments](#api-content-id-child-attachment-put).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a container\n(id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  https://myhost/wiki/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
      operationId: 'createAttachment',
      responses: {
        '200': {
          description: 'Returned if the attachments were added to the content.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentArraySchema)) },
          },
        },
        '400': {
          description: 'Returned if the content already has an attachment with the same filename.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- Attachments are disabled in Confluence.\n- The calling user does not have permission to add attachments to the\ncontent.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- The requested content is not found.\n- The user does not have permission to view it\n- The attachment exceeds the maximum configured attachment size.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['current', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
          comment: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            }),
          ),
          minorEdit: Schema.instanceOf(File).annotate({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    describeRoute({
      tags: ['Content - attachments'],
      summary: 'Update attachment properties',
      description:
        'Updates the attachment properties, i.e. the non-binary data of an attachment\nlike the filename, media-type, comment, and parent container.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'updateAttachmentProperties',
      responses: {
        '200': {
          description: 'Returned if the attachment is updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentSchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- The attachment id is invalid.\n- The attachment version number is invalid.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The calling user is not permitted to update or move the attachment.\n- The attachment is being moved to an invalid content type.',
          content: {},
        },
        '404': {
          description: 'Returned if no attachment is found for the attachment ID.',
          content: {},
        },
        '409': {
          description:
            'Returned if the version of the supplied attachment does not match\nthe version of the attachment stored in the database.',
          content: {},
        },
      },
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['write:confluence-file', 'write:confluence-props'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, attachmentId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AttachmentPropertiesUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    describeRoute({
      tags: ['Content - attachments'],
      summary: 'Update attachment data',
      description:
        "Updates the binary data of an attachment, given the attachment ID, and\noptionally the comment and the minor edit field.\n\nThis method is essentially the same as [Create or update attachments](#api-content-id-child-attachment-put),\nexcept that it matches the attachment ID rather than the name.\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command updates an attachment (id='att456') that is attached\nto a piece of content (id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment/att456/data\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
      operationId: 'updateAttachmentData',
      responses: {
        '200': {
          description: 'Returned if the attachment is updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentSchema)) },
          },
        },
        '400': { description: 'Returned if the attachment id is invalid.', content: {} },
        '404': {
          description: 'Returned if no attachment is found for the attachment ID.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, attachmentId: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
          comment: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            }),
          ),
          minorEdit: Schema.instanceOf(File).annotate({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    describeRoute({
      tags: ['Content - attachments'],
      summary: 'Get URI to download attachment',
      description: "Redirects the client to a URL that serves an attachment's binary data.",
      operationId: 'downloadAttatchment',
      responses: {
        '302': { description: 'Returned if download URL is found.' },
        '400': {
          description:
            "Returned if version number is greater than attachment's latest version number or an invalid value.",
        },
        '401': { description: 'Returned if there are authentication issues in request.' },
        '404': {
          description:
            'Returned if;\n\n- No content is found with the specified content ID.\n- The specified content does not contain an attachment with the specified attachment ID.\n- The calling user does not have permission to view the attachment.',
        },
      },
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['readonly:content.attachment:confluence'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, attachmentId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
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
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    describeRoute({
      tags: ['Content - children and descendants'],
      summary: 'Get content descendants',
      deprecated: true,
      description:
        "Returns a map of the descendants of a piece of content. This is similar\nto [Get content children](#api-content-id-child-get), except that this\nmethod returns child pages at all levels, rather than just the direct\nchild pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nThe map will always include all descendant types that are valid for the content.\nHowever, if the content has no instances of a descendant type, the map will\ncontain an empty array for that descendant type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
      operationId: 'getContentDescendants',
      responses: {
        '200': {
          description: 'Returned if the requested descendants are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentChildrenSchema)),
            },
          },
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['attachment', 'comment', 'page']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    describeRoute({
      tags: ['Content - children and descendants'],
      summary: 'Get content descendants by type',
      deprecated: true,
      description:
        "Returns all descendants of a given type, for a piece of content. This is\nsimilar to [Get content children by type](#api-content-id-child-type-get),\nexcept that this method returns child pages at all levels, rather than just\nthe direct child pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nCustom content types that are provided by apps can also be returned.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
      operationId: 'getDescendantsOfType',
      responses: {
        '200': {
          description: 'Returned if the requested content is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentArraySchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- Any of the required request params are missing.\n- The request is invalid such as negative start param, a format besides int32 for limit etc.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['page', 'comment', 'attachment']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          depth: Schema.Literals([
            'all',
            'root',
            '<any positive integer argument in the range of 1 and 100>',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    describeRoute({
      tags: ['Content - macro body'],
      summary: 'Get macro body by macro ID',
      description:
        'Returns the body of a macro in storage format, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters. This method is mainly used by Cloud apps.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
      operationId: 'getMacroBodyByMacroId',
      responses: {
        '200': {
          description: 'Returned if the requested macro body is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MacroInstanceSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- The macro does not exist in the specified version.\n- There is no macro matching the given macro ID or hash.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          macroId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    describeRoute({
      tags: ['Content - macro body'],
      summary: 'Get macro body by macro ID and convert the representation synchronously',
      description:
        'Returns the body of a macro in format specified in path, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
      operationId: 'getAndConvertMacroBodyByMacroId',
      responses: {
        '200': {
          description: 'Returned if the requested content body is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentBodySchema)) },
          },
        },
        '400': {
          description:
            'Returned if invalid content representation is requested, or context is missing.',
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- The macro does not exist in the specified version.\n- There is no macro matching the given macro ID or hash.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          macroId: Schema.String,
          to: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          spaceKeyContext: Schema.optionalKey(Schema.String),
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    describeRoute({
      tags: ['Content - macro body'],
      summary: 'Get macro body by macro ID and convert representation Asynchronously',
      description:
        'Returns Async Id of the conversion task which will convert the macro into a content body of the desired format.\nThe result will be available for 5 minutes after completion of the conversion.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
      operationId: 'getAndAsyncConvertMacroBodyByMacroId',
      responses: {
        '200': {
          description: 'Returned if the requested macro conversion request is created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AsyncIdSchema)) },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- The macro does not exist in the specified version.\n- There is no macro matching the given macro ID or hash.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          macroId: Schema.String,
          to: Schema.Literals(['export_view', 'view', 'styled_view']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          allowCache: Schema.String.check(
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
          spaceKeyContext: Schema.optionalKey(Schema.String),
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    describeRoute({
      tags: ['Content labels'],
      summary: 'Add labels to content',
      description:
        'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'addLabelsToContent',
      responses: {
        '200': {
          description: 'Returned if the labels are added to the content.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelArraySchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- The body contains labels with invalid characters or too many characters.\n- The body contains too many labels.\n- The target content would contain too many labels after the operation.\n- The calling user does not have permission to edit labels.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user can view but not edit the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([LabelCreateArraySchema, LabelCreateSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    describeRoute({
      tags: ['Content labels'],
      summary: 'Remove label from content using query parameter',
      description:
        'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content](#api-content-id-label-label-delete)\nexcept that the label name is specified via a query parameter.\n\nUse this method if the label name has "/" characters, as\n[Remove label from content using query parameter](#api-content-id-label-delete)\ndoes not accept "/" characters for the label name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'removeLabelFromContentUsingQueryParameter',
      responses: {
        '204': {
          description: 'Returned if the label is removed. The response body will be empty.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user can view but not edit the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    describeRoute({
      tags: ['Content labels'],
      summary: 'Remove label from content',
      description:
        'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content using query parameter](#api-content-id-label-delete)\nexcept that the label name is specified via a path parameter.\n\nUse this method if the label name does not have "/" characters, as the path\nparameter does not accept "/" characters for security reasons. Otherwise,\nuse [Remove label from content using query parameter](#api-content-id-label-delete).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'removeLabelFromContent',
      responses: {
        '204': {
          description: 'Returned if the label is removed. The response body will be empty.',
          content: {},
        },
        '400': { description: 'Returned if the label name has a "/" character.', content: {} },
        '403': {
          description: 'Returned if the calling user can view but not edit the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, label: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get watches for page',
      description:
        "Returns the watches for a page. A user that watches a page will receive\nreceive notifications when the page is updated.\n\nIf you want to manage watches for a page, use the following `user` methods:\n\n- [Get content watch status for user](#api-user-watch-content-contentId-get)\n- [Add content watch](#api-user-watch-content-contentId-post)\n- [Remove content watch](#api-user-watch-content-contentId-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getWatchesForPage',
      responses: {
        '200': {
          description: 'Returned if the requested watches are returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WatchArraySchema)) },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get watches for space',
      description:
        "Returns all space watches for the space that the content is in. A user that\nwatches a space will receive receive notifications when any content in the\nspace is updated.\n\nIf you want to manage watches for a space, use the following `user` methods:\n\n- [Get space watch status for user](#api-user-watch-space-spaceKey-get)\n- [Add space watch](#api-user-watch-space-spaceKey-post)\n- [Remove space watch](#api-user-watch-space-spaceKey-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getWatchesForSpace',
      responses: {
        '200': {
          description: 'Returned if the requested watches are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpaceWatchArraySchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    describeRoute({
      tags: ['Content - children and descendants'],
      summary: 'Copy page hierarchy',
      description:
        'Copy page hierarchy allows the copying of an entire hierarchy of pages and their associated properties, permissions and attachments.\n The id path parameter refers to the content id of the page to copy, and the new parent of this copied page is defined using the destinationPageId in the request body.\n The titleOptions object defines the rules of renaming page titles during the copy;\n for example, search and replace can be used in conjunction to rewrite the copied page titles.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the /longtask/<taskId> REST API to get the copy task status.',
      operationId: 'copyPageHierarchy',
      responses: {
        '202': {
          description: 'Returns a full JSON representation of a long running task',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LongTaskSchema)) },
          },
        },
        '400': {
          description:
            'Returned if the title prefix is invalid (e.g. is empty, creates a conflict)',
          content: {},
        },
        '403': {
          description:
            'Returned if the user does not have permission to create content at source and destination',
          content: {},
        },
        '404': {
          description: 'Returned if original page or destination page does not exist.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CopyPageHierarchyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    describeRoute({
      tags: ['Content - children and descendants'],
      summary: 'Copy single page',
      description:
        "Copies a single page and its associated properties, permissions, attachments, and custom contents.\n The `id` path parameter refers to the content ID of the page to copy. The target of the page to be copied\n is defined using the `destination` in the request body and can be one of the following types.\n\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `existing_page`: page will be copied and replace the specified page\n\nBy default, the following objects are expanded: `space`, `history`, `version`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Add' permission for the space that the content will be copied in and permission to update the content if copying to an `existing_page`.",
      operationId: 'copyPage',
      responses: {
        '200': {
          description: 'Returned if the content is copied.',
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(ContentSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- destination or any of its fields are not specified.\n- destination.type is invalid.\n- sub-expansions limit exceeds.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description:
            'Returned if the user does not have permission to create content at destination.',
          content: {},
        },
        '404': {
          description:
            "Returned if;\n\n- the original page doesn't exist.\n- the destination page doesn’t exist.\n- the destination space doesn’t exist.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CopyPageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    describeRoute({
      tags: ['Content permissions'],
      summary: 'Check content permissions',
      description:
        "Check if a user or a group can perform an operation to the specified content. The `operation` to check\nmust be provided. The user’s account ID or the ID of the group can be provided in the `subject` to check\npermissions against a specified user or group. The following permission checks are done to make sure that the\nuser or group has the proper access:\n\n- site permissions\n- space permissions\n- content restrictions\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission) if checking permission for self,\notherwise 'Confluence Administrator' global permission is required.",
      operationId: 'checkContentPermission',
      responses: {
        '200': {
          description: 'Returned if the permission check completed successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionCheckResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- If any of the required fields are missing.\n- If specified `subject` or `operation` is invalid.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have permission perform the check.',
          content: {},
        },
        '404': { description: 'Returned if there is no content with the given ID.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.permission'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ContentPermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Get restrictions',
      description:
        'Returns the restrictions on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getRestrictions',
      responses: {
        '200': {
          description: 'Returned if the requested restrictions are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentRestrictionArraySchema)),
            },
          },
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'restrictions.user',
                    'read.restrictions.user',
                    'update.restrictions.user',
                    'restrictions.group',
                    'read.restrictions.group',
                    'update.restrictions.group',
                    'content',
                  ]),
                ),
              ),
            ),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Update restrictions',
      description:
        'Updates restrictions for a piece of content. For each operation in the request,\nthe supplied `user` and `group` lists replace the corresponding existing lists.\nOmitted operations and omitted user or group lists are preserved. An explicitly\nempty list (`{"results": []}` or `[]`) clears that list.\n\nUse `read` for viewing restrictions and `update` for editing restrictions.\nWhile content remains view restricted, an editor must also be able to view it.\nRemoving an editor\'s `read` restriction while retaining their `update` restriction\nreturns `400`. Remove their `update` restriction too, or clear all `read`\nrestrictions to remove direct viewing restrictions. Restrictions inherited\nfrom ancestors still apply.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'updateRestrictions',
      responses: {
        '200': {
          description: 'Returned if the requested restrictions are updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentRestrictionArraySchema)),
            },
          },
        },
        '400': {
          description:
            "Returned if:\n\n- The request is empty, repeats an operation, uses an unsupported operation,\n  or specifies invalid users or groups.\n- The resulting restrictions for a supplied operation are nonempty and do not\n  include the calling user in the `user` list. Membership in a restricted group\n  does not satisfy this check. Callers with super-admin permissions are exempt.\n- An attempt is made to remove an editor's read restriction while retaining\n  their update restriction and keeping the content view restricted.",
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to update restrictions\nfor the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'restrictions.user',
                    'read.restrictions.user',
                    'update.restrictions.user',
                    'restrictions.group',
                    'read.restrictions.group',
                    'update.restrictions.group',
                    'content',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentRestrictionAddOrUpdateArraySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Add restrictions',
      description:
        "Adds the supplied users and groups to the content's restrictions, preserving\nexisting restrictions. Use `read` for viewing restrictions and `update` for\nediting restrictions. Omitted or empty user and group lists add no restrictions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
      operationId: 'addRestrictions',
      responses: {
        '200': {
          description: 'Returned if the requested restrictions are added.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentRestrictionArraySchema)),
            },
          },
        },
        '400': {
          description:
            'Returned if:\n\n- The request is empty, repeats an operation, uses an unsupported operation,\n  or specifies invalid users or groups.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to add restrictions to\nthe content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'restrictions.user',
                    'read.restrictions.user',
                    'update.restrictions.user',
                    'restrictions.group',
                    'read.restrictions.group',
                    'update.restrictions.group',
                    'content',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentRestrictionAddOrUpdateArraySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Delete restrictions',
      description:
        'Removes all restrictions (read and update) on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'deleteRestrictions',
      responses: {
        '200': {
          description: 'Returned if the restrictions are removed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentRestrictionArraySchema)),
            },
          },
        },
        '400': {
          description: 'Returned if any of the above validation rules are violated',
          content: {},
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to alter the\nrestrictions on the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'restrictions.user',
                    'read.restrictions.user',
                    'update.restrictions.user',
                    'restrictions.group',
                    'read.restrictions.group',
                    'update.restrictions.group',
                    'content',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Get restrictions by operation',
      description:
        'Returns restrictions on a piece of content by operation. This method is\nsimilar to [Get restrictions](#api-content-id-restriction-get) except that\nthe operations are properties of the return object, rather than items in\na results array.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getRestrictionsByOperation',
      responses: {
        '200': {
          description: 'Returned if the requested restrictions are returned.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      operationType: Schema.optionalKey(ContentRestrictionSchema),
                      _links: Schema.optionalKey(GenericLinksSchema),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['restrictions.user', 'restrictions.group', 'content']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Get restrictions for operation',
      description:
        'Returns the restictions on a piece of content for a given operation (read\nor update).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getRestrictionsForOperation',
      responses: {
        '200': {
          description: 'Returned if the requested restrictions are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentRestrictionSchema)),
            },
          },
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, operationKey: Schema.Literals(['read', 'update']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['restrictions.user', 'restrictions.group', 'content']),
                ),
              ),
            ),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Get content restriction status for group',
      description:
        'Returns whether the specified content restriction applies to a group.\nFor example, if a page with `id=123` has a `read` restriction for the `123456` group id,\nthe following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/byGroupId/123456`\n\nNote that a response of `true` does not guarantee that the group can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getIndividualGroupRestrictionStatusByGroupId',
      responses: {
        '200': {
          description:
            'Returns true if the content restriction applies to the group. The response\nwill not return a response body.',
          content: {},
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the\ncontent.',
          content: {},
        },
        '404': {
          description:
            'Returned if\n- There is no content with the given ID.\n- An invalid operation or group is specified.\n- Given groupId is blank or has invalid characters',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Add group to content restriction',
      description:
        'Adds a group to a content restriction by Group Id. That is, grant read or update\npermission to the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'addGroupToContentRestrictionByGroupId',
      responses: {
        '200': {
          description:
            'Returned if the group is added to the content restriction by Group Id. The response\nbody will be empty.',
          content: {},
        },
        '400': { description: 'Returned if;\n- Group Id is not valid', content: {} },
        '403': {
          description:
            'Returned if the calling user does not have permission to update the\ncontent.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- An invalid operation or group id is specified.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Remove group from content restriction',
      description:
        'Removes a group from a content restriction. That is, remove read or update\npermission for the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'removeGroupFromContentRestriction',
      responses: {
        '200': {
          description:
            'Returned if the group is removed from the content restriction. The response\nbody will be empty.',
          content: {},
        },
        '400': {
          description:
            "The group's ID is blank, or removing its read restriction would leave it with an update restriction while the content remains view restricted.",
          content: {},
        },
        '403': {
          description: 'Returned if the calling user does not have permission to view the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- The restriction to be deleted does not exist.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          operationKey: Schema.Literals(['read', 'update']),
          groupId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Get content restriction status for user',
      description:
        'Returns whether the specified content restriction applies to a user.\nFor example, if a page with `id=123` has a `read` restriction for a user with an account ID of\n`384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`, the following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/user?accountId=384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`\n\nNote that a response of `true` does not guarantee that the user can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getContentRestrictionStatusForUser',
      responses: {
        '200': {
          description:
            'Return true if the content restriction applies to the user. The response\nbody will be empty.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- An invalid operation or user is specified.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, operationKey: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Add user to content restriction',
      description:
        'Adds a user to a content restriction. That is, grant read or update\npermission to the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'addUserToContentRestriction',
      responses: {
        '200': {
          description:
            'Returned if the user is added to the content restriction. The response\nbody will be empty.',
          content: {},
        },
        '400': { description: 'Returned if;\n\n- Provided restrictions are invalid', content: {} },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- An invalid operation or group is specified.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, operationKey: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    describeRoute({
      tags: ['Content restrictions'],
      summary: 'Remove user from content restriction',
      description:
        'Removes a user from a content restriction. That is, remove read or update\npermission for the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'removeUserFromContentRestriction',
      responses: {
        '200': {
          description:
            'Returned if the user is removed from the content restriction. The response\nbody will be empty.',
          content: {},
        },
        '400': {
          description:
            "Removing the user's read restriction would leave them with an update restriction while the content remains view restricted.",
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- The calling user does not have permission to view the content.\n- An invalid operation or group is specified.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, operationKey: Schema.Literals(['read', 'update']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    describeRoute({
      tags: ['Content states'],
      summary: 'Get content state',
      description:
        'Gets the current content state of the draft or current version of content. To specify the draft version, set\nthe parameter status to draft, otherwise archived or current will get the relevant published state.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getContentState',
      responses: {
        '200': {
          description: 'Returned if permission allows viewing of content.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentStateResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have content view permission.' },
        '404': { description: 'Returned if the content with given id can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['current', 'draft', 'archived']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    describeRoute({
      tags: ['Content states'],
      summary: 'Set the content state of a content and publishes a new version of the content.',
      description:
        "Sets the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new state.\n\nYou may pass in either an id of a state, or the name and color of a desired new state.\nIf all 3 are passed in, id will be used.\nIf the name and color passed in already exist under the current user's existing custom states, the existing state will be reused.\nIf custom states are disabled in the space of the content (which can be determined by getting the content state space settings of the content's space)\nthen this set will fail.\n\nYou may not remove a content state via this PUT request. You must use the DELETE method. A specified state is required in the body of this request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
      operationId: 'setContentState',
      responses: {
        '200': {
          description: 'Returned if content state is set successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentStateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid Name/Color, non-existent id of content state, or type of state desired is not allowed.\nName must be less than or exactly 20 characters. Color must be a valid hex string.\nStatus must be in [draft,current].',
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have content edit permission.' },
        '404': { description: 'Returned if the content with given id can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.Literals(['current', 'draft']) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentStateRestInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    describeRoute({
      tags: ['Content states'],
      summary: 'Removes the content state of a content and publishes a new version.',
      description:
        'Removes the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'removeContentState',
      responses: {
        '200': {
          description: 'Returned if content state is removed from content.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentStateResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have content edit permission.' },
        '404': { description: 'Returned if the content with given id can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['current', 'draft'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    describeRoute({
      tags: ['Content states'],
      summary: 'Gets available content states for content.',
      description:
        'Gets content states that are available for the content to be set as.\nWill return all enabled Space Content States.\nWill only return most the 3 most recently published custom content states to match UI editor list.\nTo get all custom content states, use the /content-states endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'getAvailableContentStates',
      responses: {
        '200': {
          description: 'Returned if the content is found and permission is valid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AvailableContentStatesSchema)),
            },
          },
        },
        '400': { description: 'Invalid status for content. Must be in [current,draft,archived].' },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have content edit permission.' },
        '404': { description: 'Returned if the content with given id can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    describeRoute({
      tags: ['Content versions'],
      summary: 'Restore content version',
      description:
        'Restores a historical version to be the latest version. That is, a new version\nis created with the content of the historical version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'restoreContentVersion',
      responses: {
        '200': {
          description: 'Returned if the version is restored.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionSchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- There is no content with the given ID.\n- There is no version with the given version number.\n- The version number is the current version.',
          content: {},
        },
        '403': {
          description: "Returned if the calling user doesn't have permission to edit the\ncontent.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VersionRestoreSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    describeRoute({
      tags: ['Content versions'],
      summary: 'Delete content version',
      description:
        'Delete a historical version. This does not delete the changes made to the\ncontent in that version, rather the changes for the deleted version are\nrolled up into the next version. Note, you cannot delete the current version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'deleteContentVersion',
      responses: {
        '204': { description: 'Returned if the version is deleted.', content: {} },
        '400': {
          description:
            'Returned if;\n\n- The content or version cannot be found.\n- The current version is specified.',
          content: {},
        },
        '403': {
          description: "Returned if the calling user doesn't have permission to edit the\ncontent.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content-states',
    describeRoute({
      tags: ['Content states'],
      summary: 'Get Custom Content States',
      description:
        'Get custom content states that authenticated user has created.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**\nMust have user authentication.',
      operationId: 'getCustomContentStates',
      responses: {
        '200': {
          description:
            'Custom Content States that user has crated. Returned if user authenticated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContentStateSchema))),
            },
          },
        },
        '401': { description: 'Returned if user is not authenticated.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    describeRoute({
      tags: ['Content body'],
      summary: 'Asynchronously convert content body',
      description:
        "Converts a content body from one format to another format asynchronously.\nReturns the asyncId for the asynchronous task.\n\nSupported conversions:\n\n- atlas_doc_format: editor, export_view, storage, styled_view, view\n- storage: atlas_doc_format, editor, export_view, styled_view, view\n- editor: storage\n\nNo other conversions are supported at the moment.\nOnce a conversion is completed, it will be available for 5 minutes at the result endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
      operationId: 'asyncConvertContentBodyRequest',
      responses: {
        '200': {
          description:
            'Returned if the content is added to the messaging queue for conversion. This id will be available for 5 minutes after the conversion is complete.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AsyncIdSchema)) },
          },
        },
        '400': {
          description:
            'Returned\n- if the content body or conversion context is invalid or null\n- if the value is improperly formed\n- any conversion type other than export_view',
          content: {},
        },
        '404': {
          description: 'Returned if content cannot be found with the provided context.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ to: Schema.Literal('export_view') })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          spaceKeyContext: Schema.optionalKey(Schema.String),
          contentIdContext: Schema.optionalKey(Schema.String),
          allowCache: Schema.String.check(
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
          embeddedContentRender: Schema.Literals(['current', 'version-at-save']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContentBodyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    describeRoute({
      tags: ['Content body'],
      summary:
        'Get asynchronously converted content body from the id or the current status of the task.',
      description:
        "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
      operationId: 'asyncConvertContentBodyResponse',
      responses: {
        '200': {
          description:
            'Returned if successfully found an async conversion task associated with the id.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsyncContentBodySchema)),
            },
          },
        },
        '400': { description: 'Returned if the async id is invalid.', content: {} },
        '401': {
          description:
            'Returned if the request was not made by an anonymous user and user is not authenticated.',
          content: {},
        },
        '403': {
          description:
            'Returned if the requesting user is not the user who made the conversion request.',
          content: {},
        },
        '404': {
          description:
            'Returned if async macro conversion task cannot be found with the provided id.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    describeRoute({
      tags: ['Content body'],
      summary: 'Get asynchronous content body conversion task result in bulk',
      description:
        "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\nNote that there is a maximum limit of 50 task results per request to this endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'bulkAsyncConvertContentBodyResponse',
      responses: {
        '200': {
          description: 'Returned if asynchronous conversion tasks are successfully found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsyncContentBodyArraySchema)),
            },
          },
        },
        '400': {
          description: 'Returned if there are more than 50 results requested.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    describeRoute({
      tags: ['Content body'],
      summary: 'Create asynchronous content body conversion tasks in bulk',
      description:
        "Asynchronously converts content bodies from one format to another format in bulk. Use the Content body\nREST API to get the status of conversion tasks. Note that there is a maximum limit of 10 conversions per\nrequest to this endpoint.\n\nSupported conversions:\n\n- storage: editor, export_view, styled_view, view\n- editor: storage\n\nOnce a conversion task is completed, it is available for polling for up to 5 minutes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if the `spaceKeyContext` or\n`contentIdContext` are present.",
      operationId: 'bulkAsyncConvertContentBodyRequest',
      responses: {
        '200': {
          description:
            'Returned if asynchronous tasks are created to convert content bodies. If a conversion task fails to be created, a “FAILED_TO_QUEUE” string will be returned instead of an asyncId.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AsyncIdArraySchema)) },
          },
        },
        '400': {
          description: 'Returned if there are more than 10 conversions requested.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkContentBodyConversionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/label',
    describeRoute({
      tags: ['Label info'],
      summary: 'Get label information',
      description:
        "Returns label information and a list of contents associated with the label.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission). Only contents\nthat the user is permitted to view is returned.",
      operationId: 'getAllLabelContent',
      responses: {
        '200': {
          description: 'Returned if the query fetches zero or more results.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelDetailsSchema)) },
          },
        },
        '400': {
          description:
            'Returned if no label name is provide or\nif content type provided in the query is invalid.',
          content: {},
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view\nany content including label info.',
          content: {},
        },
        '404': {
          description:
            'Returned if the lable name is invalid or if no label is found for a given label.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals(['page', 'blogpost', 'attachment', 'page_template']),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group',
    describeRoute({
      tags: ['Group'],
      summary: 'Get groups',
      description:
        "Returns all user groups. The returned groups are ordered alphabetically in\nascending order by group name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroups',
      responses: {
        '200': {
          description: 'Returned if the requested groups are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema)),
            },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to view\ngroups.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          accessType: Schema.optionalKey(Schema.Literals(['user', 'admin', 'site-admin'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group',
    describeRoute({
      tags: ['Group'],
      summary: 'Create new user group',
      description:
        'Creates a new user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'createGroup',
      responses: {
        '201': {
          description: 'Returned if the group was created successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
        },
        '400': { description: 'Returned if the name is missing or invalid.', content: {} },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
        '403': { description: 'Returned if the user is not a site admin.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(GroupNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/by-id',
    describeRoute({
      tags: ['Group'],
      summary: 'Get group',
      description:
        "Returns a user group for a given group id.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupByGroupId',
      responses: {
        '200': {
          description: 'Returned if the requested group is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to view\ngroups.',
          content: {},
        },
        '404': { description: 'Returned if the group does not exist.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/by-id',
    describeRoute({
      tags: ['Group'],
      summary: 'Delete user group',
      description:
        'Delete user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'removeGroupById',
      responses: {
        '204': { description: 'Returned if the group was removed successfully.', content: {} },
        '400': { description: 'Returned if the id is missing or invalid.', content: {} },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
        '403': { description: 'Returned if the user is not a site admin.', content: {} },
        '404': { description: 'If no user group by the given id exists.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/picker',
    describeRoute({
      tags: ['Group'],
      summary: 'Search groups by partial query',
      description: 'Get search results of groups by partial query provided.',
      operationId: 'searchGroups',
      responses: {
        '200': {
          description: 'Returns a full JSON representation of group collection.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema)),
            },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to view\ngroups.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          shouldReturnTotalSize: Schema.String.check(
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
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    describeRoute({
      tags: ['Group'],
      summary: 'Get group members',
      description:
        "Returns the users that are members of a group.\n\nUse updated Get group API\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupMembersByGroupId',
      responses: {
        '200': {
          description: 'Returned if the requested users are returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserArraySchema)) },
          },
        },
        '400': { description: 'Returned if given limit is greater than 200', content: {} },
        '403': {
          description: 'Returned if the calling user does not have permission to view users.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          shouldReturnTotalSize: Schema.String.check(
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    describeRoute({
      tags: ['Group'],
      summary: 'Add member to group by groupId',
      description:
        'Adds a user as a member in a group represented by its groupId\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'addUserToGroupByGroupId',
      responses: {
        '201': { description: 'Returned if the group was created successfully.', content: {} },
        '400': {
          description: 'Returned if the groupId or accountId are missing or invalid.',
          content: {},
        },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
        '403': { description: 'Returned if the user is not a site admin.', content: {} },
        '404': { description: 'If no user group by the give name exists.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    describeRoute({
      tags: ['Group'],
      summary: 'Remove member from group using group id',
      description:
        'Remove user as a member from a group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'removeMemberFromGroupByGroupId',
      responses: {
        '204': { description: 'Returned if the group was removed successfully.', content: {} },
        '400': { description: 'Returned if the name is missing or invalid.', content: {} },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
        '403': {
          description:
            'Returned if the user is not a site admin.\nNote: A 204 is returned if the user is not part of the\ngroup.',
          content: {},
        },
        '404': {
          description:
            'If no user group by the give name exists or if no user exists\nfor the given accountId.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          accountId: Schema.String,
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask',
    describeRoute({
      tags: ['Long-running task'],
      summary: 'Get long-running tasks',
      description:
        "Returns information about all active long-running tasks (e.g. space export),\nsuch as how long each task has been running and the percentage of each task\nthat has completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getTasks',
      responses: {
        '200': {
          description: 'Returned if the requested tasks are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LongTaskStatusArraySchema)),
            },
          },
        },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:content.metadata:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask/:id',
    describeRoute({
      tags: ['Long-running task'],
      summary: 'Get long-running task',
      description:
        "Returns information about an active long-running task (e.g. space export),\nsuch as how long it has been running and the percentage of the task that\nhas completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getTask',
      responses: {
        '200': {
          description: 'Returned if the requested task is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LongTaskStatusWithLinksSchema)),
            },
          },
        },
        '401': {
          description: 'Returned if the calling user is not logged in to Confluence.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no task with the given ID.\n- The calling user does not have permission to view the task.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    describeRoute({
      tags: ['Relation'],
      summary: 'Find target entities related to a source entity',
      description:
        "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all content that the current user\nhas an 'ignore' relationship with:\n`GET /wiki/rest/api/relation/ignore/from/user/current/to/content`\nNote, 'ignore' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
      operationId: 'findTargetFromSource',
      responses: {
        '200': {
          description: 'Returned if the requested relationships are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelationArraySchema)),
            },
          },
        },
        '400': { description: 'Returned if the request is invalid.', content: {} },
        '403': {
          description: 'Returned if the user does not have permission to view the\nrelationships.',
          content: {},
        },
        '404': { description: 'Returned if the target entity does not exist.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(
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
          targetVersion: Schema.optionalKey(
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
            ),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    describeRoute({
      tags: ['Relation'],
      summary: 'Find relationship from source to target',
      description:
        "Find whether a particular type of relationship exists from a source\nentity to a target entity. Note, relationships are one way.\n\nFor example, you can use this method to find whether the current user has\nselected a particular page as a favorite (i.e. 'save for later'):\n`GET /wiki/rest/api/relation/favourite/from/user/current/to/content/123`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
      operationId: 'getRelationship',
      responses: {
        '200': {
          description: 'Returned if the relationship exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RelationSchema)) },
          },
        },
        '400': { description: 'Returned if the request is invalid.', content: {} },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have permission to view the\nrelationship.',
          content: {},
        },
        '404': { description: 'Returned if the relationship does not exist.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(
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
          targetVersion: Schema.optionalKey(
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    describeRoute({
      tags: ['Relation'],
      summary: 'Create relationship',
      description:
        "Creates a relationship between two entities (user, space, content). The\n'favourite' relationship is supported by default, but you can use this method\nto create any type of relationship between two entities.\n\nFor example, the following method creates a 'sibling' relationship between\ntwo pieces of content:\n`PUT /wiki/rest/api/relation/sibling/from/content/123/to/content/456`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'createRelationship',
      responses: {
        '200': {
          description: 'Returned if the relationship is created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RelationSchema)) },
          },
        },
        '400': { description: 'Returned if the request is invalid.', content: {} },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have permission to use Confluence.',
          content: {},
        },
        '404': {
          description: 'Returned if the user, space or content could not be found.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(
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
          targetVersion: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    describeRoute({
      tags: ['Relation'],
      summary: 'Delete relationship',
      description:
        "Deletes a relationship between two entities (user, space, content).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).\nFor favourite relationships, the current user can only delete their own\nfavourite relationships. A space administrator can delete favourite\nrelationships for any user.",
      operationId: 'deleteRelationship',
      responses: {
        '204': {
          description: "Returned if the relationship is deleted or the relationship didn't\nexist.",
          content: {},
        },
        '400': { description: 'Returned if the request is invalid.', content: {} },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have permission to delete the\nrelationship.',
          content: {},
        },
        '404': {
          description: 'Returned if the user, space or content could not be found.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          sourceKey: Schema.String,
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(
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
          targetVersion: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    describeRoute({
      tags: ['Relation'],
      summary: 'Find source entities related to a target entity',
      description:
        "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all users that have a 'collaborator'\nrelationship to a piece of content with an ID of '1234':\n`GET /wiki/rest/api/relation/collaborator/to/content/1234/from/user`\nNote, 'collaborator' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
      operationId: 'findSourcesForTarget',
      responses: {
        '200': {
          description: 'Returned if the requested relationships are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelationArraySchema)),
            },
          },
        },
        '400': { description: 'Returned if the request is invalid.', content: {} },
        '403': {
          description: 'Returned if the user does not have permission to view the\nrelationship',
          content: {},
        },
        '404': { description: 'Returned if the target entity does not exist.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationName: Schema.String,
          sourceType: Schema.Literals(['user', 'content', 'space']),
          targetType: Schema.Literals(['user', 'content', 'space']),
          targetKey: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceStatus: Schema.optionalKey(Schema.String),
          targetStatus: Schema.optionalKey(Schema.String),
          sourceVersion: Schema.optionalKey(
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
          targetVersion: Schema.optionalKey(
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['relationData', 'source', 'target']))),
            ),
          ),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search',
    describeRoute({
      tags: ['Search'],
      summary: 'Search content',
      description:
        'Searches for content using the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\n**Note that CQL input queries submitted through the `/wiki/rest/api/search` endpoint no longer support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.** \nSee this [deprecation notice](https://developer.atlassian.com/cloud/confluence/deprecation-notice-search-api/) for more details.\n\nExample initial call:\n```\n/wiki/rest/api/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\n\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the entities. Note, only entities that the user has\npermission to view will be returned.',
      operationId: 'searchByCQL',
      responses: {
        '200': {
          description: 'Returned if the requested results are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema)),
            },
          },
        },
        '400': { description: 'Returned if the CQL query cannot be parsed.', content: {} },
        '403': {
          description:
            'Returned if the calling user does not have permission to access\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['search:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          cqlcontext: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          next: Schema.String.check(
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
          prev: Schema.String.check(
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          includeArchivedSpaces: Schema.String.check(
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
          excludeCurrentSpaces: Schema.String.check(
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
          excerpt: Schema.Literals([
            'highlight',
            'indexed',
            'none',
            'highlight_unescaped',
            'indexed_unescaped',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('highlight'))),
          sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          _: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search/user',
    describeRoute({
      tags: ['Search'],
      summary: 'Search users',
      description:
        "Searches for users using user-specific queries from the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nNote that CQL input queries submitted through the `/wiki/rest/api/search/user` endpoint only support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.\n\nNote that some user fields may be set to null depending on the user's privacy settings.\nThese are: email, profilePicture, displayName, and timeZone.",
      operationId: 'searchUser',
      responses: {
        '200': {
          description: 'Returned if the requested results are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchPageResponseSearchResultSchema)),
            },
          },
        },
        '400': { description: 'Returned if the CQL query cannot be parsed.', content: {} },
        '403': {
          description:
            'Returned if the calling user does not have permission to access\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:content-details:confluence'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cql: Schema.String,
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sitePermissionTypeFilter: Schema.Literals(['all', 'externalCollaborator', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get look and feel settings',
      description:
        'Returns the look and feel settings for the site or a single space. This\nincludes attributes such as the color scheme, padding, and border radius.\n\nThe look and feel settings for a space can be inherited from the global\nlook and feel settings or provided by a theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nNone',
      operationId: 'getLookAndFeelSettings',
      responses: {
        '200': {
          description: 'Returned if the requested look and feel settings are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LookAndFeelSettingsSchema)),
            },
          },
        },
        '400': { description: 'Returned if `spaceKey` is invalid.', content: {} },
        '404': {
          description: 'Returned if there is no space with the given `spaceKey`.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    describeRoute({
      tags: ['Settings'],
      summary: 'Select look and feel settings',
      description:
        "Sets the look and feel settings to the default (global) settings, the\ncustom settings, or the current theme's settings for a space.\nThe custom and theme settings can only be selected if there is already\na theme set for a space. Note, the default space settings are inherited\nfrom the current global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'updateLookAndFeel',
      responses: {
        '200': {
          description: 'Returned if the look and feel settings were set.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LookAndFeelSelectionSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if;\n\n- `spaceKey` is invalid.\n- `lookAndFeelType` is invalid.',
          content: {},
        },
        '403': {
          description:
            "Returned if the calling user doesn't have permission to edit the\nlook and feel settings.",
          content: {},
        },
        '404': {
          description: 'Returned if there is no space with the given `spaceKey`.',
          content: {},
        },
        '409': {
          description:
            "Returned if `lookAndFeelType` is set to 'custom' or 'theme',\nand a theme is not currently set for the space.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(LookAndFeelSelectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update look and feel settings',
      description:
        "Updates the look and feel settings for the site or for a single space.\nIf custom settings exist, they are updated. If no custom settings exist,\nthen a set of custom settings is created.\n\nNote, if a theme is selected for a space, the space look and feel settings\nare provided by the theme and cannot be overridden.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'updateLookAndFeelSettings',
      responses: {
        '200': {
          description: 'Returned if the look and feel settings are updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LookAndFeelWithLinksSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- The `spaceKey` is invalid\n- The request body contains invalid data.',
          content: {},
        },
        '403': {
          description:
            "Returned if the calling user doesn't have permission to edit the\nlook and feel settings.",
          content: {},
        },
        '404': {
          description: 'Returned if there is no space with the given `spaceKey`.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LookAndFeelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    describeRoute({
      tags: ['Settings'],
      summary: 'Reset look and feel settings',
      description:
        "Resets the custom look and feel settings for the site or a single space.\nThis changes the values of the custom settings to be the same as the\ndefault settings. It does not change which settings (default or custom)\nare selected. Note, the default space settings are inherited from the\ncurrent global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'resetLookAndFeelSettings',
      responses: {
        '204': {
          description: 'Returned if the look and feel settings have been reset.',
          content: {},
        },
        '400': { description: 'Returned if `spaceKey` is invalid.', content: {} },
        '403': {
          description:
            "Returned if the calling user doesn't have permission to reset the\nlook and feel.",
          content: {},
        },
        '404': {
          description: 'Returned if there is no space with the given `spaceKey`.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/systemInfo',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get system info',
      description:
        "Returns the system information for the Confluence Cloud tenant. This\ninformation is used by Atlassian.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getSystemInfo',
      responses: {
        '200': {
          description:
            'Returned if the system information for the Confluence Cloud tenant\nis returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemInfoEntitySchema)),
            },
          },
        },
        '403': {
          description:
            'Returned when the user does not have permission to view the system\ninformation.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/theme',
    describeRoute({
      tags: ['Themes'],
      summary: 'Get themes',
      description:
        'Returns all themes, not including the default theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getThemes',
      responses: {
        '200': {
          description: 'Returned if the requested themes are returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeArraySchema)) },
          },
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/theme/selected',
    describeRoute({
      tags: ['Themes'],
      summary: 'Get global theme',
      description:
        'Returns the globally assigned theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getGlobalTheme',
      responses: {
        '200': {
          description: 'Returned if the global theme is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
          },
        },
        '404': {
          description:
            'Returned if Confluence does not have a global theme assigned, i.e.\nthe default theme is used.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    describeRoute({
      tags: ['Themes'],
      summary: 'Get theme',
      description:
        'Returns a theme. This includes information about the theme name,\ndescription, and icon.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getTheme',
      responses: {
        '200': {
          description: 'Returned if the requested theme is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
          },
        },
        '404': { description: 'Returned if there is no theme with the given key.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space',
    describeRoute({
      tags: ['Space'],
      summary: 'Create space',
      description:
        "Creates a new space. Note, currently you cannot set space labels when\ncreating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
      operationId: 'createSpace',
      responses: {
        '200': {
          description: 'Returned if the space is created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpaceSchema)) },
          },
        },
        '400': {
          description:
            'Returned if any of the following is true:\n\n- The request is invalid.\n- The space already exists.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the callig user does not have permission to create a space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SpaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/_private',
    describeRoute({
      tags: ['Space'],
      summary: 'Create private space',
      description:
        "Creates a new space that is only visible to the creator. This method is\nthe same as the [Create space](#api-space-post) method with permissions\nset to the current user only. Note, currently you cannot set space\nlabels when creating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
      operationId: 'createPrivateSpace',
      responses: {
        '200': {
          description: 'Returned if the space is created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpaceSchema)) },
          },
        },
        '400': {
          description:
            'Returned if any of the following is true:\n\n- The request is invalid.\n- The space already exists.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have permission to create a space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SpaceCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey',
    describeRoute({
      tags: ['Space'],
      summary: 'Update space',
      description:
        "Updates the name, description, or homepage of a space.\n\n-   For security reasons, permissions cannot be updated via the API and\nmust be changed via the user interface instead.\n-   Currently you cannot set space labels when updating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'updateSpace',
      responses: {
        '200': {
          description: 'Returned if the space is updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpaceSchema)) },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if any of the following is true:\n\n- There is no space with the given key\n- The calling user does not have permission to update the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SpaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    describeRoute({
      tags: ['Space'],
      summary: 'Delete space',
      description:
        "Permanently deletes a space without sending it to the trash. Note, the space will be deleted in a long running task.\nTherefore, the space may not be deleted yet when this method has\nreturned. Clients should poll the status link that is returned in the\nresponse until the task completes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'deleteSpace',
      responses: {
        '202': {
          description: 'Returns a pointer to the status of the space deletion task.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LongTaskSchema)) },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if any of the following is true:\n\n- There is no space with the given key.\n- The calling user does not have permission to delete the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    describeRoute({
      tags: ['Space permissions'],
      summary: 'Add new permission to space',
      description:
        "Adds new permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'addPermissionToSpace',
      responses: {
        '200': {
          description: 'Returned if the requested content is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpacePermissionV2Schema)),
            },
          },
        },
        '400': {
          description:
            "Used for various errors. Such as:\n- Permission already exists for the given user or group.\n- 'read space' permission doesn't exist for the given user or group.\n- No group found with the given groupName or groupId",
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': { description: "Returned if the user isn't authorized.", content: {} },
        '404': {
          description:
            'Returned if any of the following is true:\n- There is no space with the given key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [
        { basicAuth: [] },
        {
          oAuthDefinitions: [
            'read:space.permission:confluence',
            'write:space.permission:confluence',
          ],
        },
      ],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SpacePermissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    describeRoute({
      tags: ['Space permissions'],
      summary: 'Add new custom content permission to space',
      description:
        "Adds new custom content permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Only apps can access this REST resource and only make changes to the respective app permissions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'addCustomContentPermissions',
      responses: {
        '200': { description: 'Returned if the requested content is returned.', content: {} },
        '400': {
          description:
            "Used for various errors. Such as:\n- Permission already exists for the given user or group.\n- 'read space' permission doesn't exist for the given user or group.\n- No group found with the given groupName or groupId",
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': { description: "Returned if the user isn't authorized.", content: {} },
        '404': {
          description:
            'Returned if any of the following is true:\n- There is no space with the given key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [
        { basicAuth: [] },
        {
          oAuthDefinitions: [
            'read:space.permission:confluence',
            'write:space.permission:confluence',
          ],
        },
      ],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SpacePermissionCustomContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    describeRoute({
      tags: ['Space permissions'],
      summary: 'Remove a space permission',
      description:
        "Removes a space permission. Note that removing Read Space permission for a user or group will remove all\nthe space permissions for that user or group.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'removePermission',
      responses: {
        '204': { description: 'Permission successfully removed.', content: {} },
        '400': {
          description:
            'Used for various errors. Such as:\n- All of the admin permissions cannot be removed from a space.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': { description: "Returned if the user isn't authorized.", content: {} },
        '404': {
          description:
            'Returned if any of the following is true:\n- There is no permission with the given id.\n- There is no space with the given key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:space.permission:confluence'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/settings',
    describeRoute({
      tags: ['Space settings'],
      summary: 'Get space settings',
      description:
        "Returns the settings of a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getSpaceSettings',
      responses: {
        '200': {
          description: 'Returned if the space settings are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpaceSettingsSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no space with the given key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    describeRoute({
      tags: ['Space settings'],
      summary: 'Update space settings',
      description:
        'Updates the settings for a space.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/space`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.',
      operationId: 'updateSpaceSettings',
      responses: {
        '200': {
          description: 'Returned if space settings are updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpaceSettingsSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no space with the given key.\n- The calling user does not have permission to update the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SpaceSettingsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    describeRoute({
      tags: ['Content states'],
      summary: 'Get space suggested content states',
      description:
        "Get content states that are suggested in the space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getSpaceContentStates',
      responses: {
        '200': {
          description:
            'Returned if the requested space exists, and user has space view permission.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ContentStateSchema).annotate({
                    description: 'Space suggested content states that users can choose from',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have space admin permission.' },
        '404': { description: 'Returned if the space with given key can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    describeRoute({
      tags: ['Content states'],
      summary: 'Get content state settings for space',
      description:
        "Get object describing whether content states are allowed at all, if custom content states or space content states\nare restricted, and a list of space content states allowed for the space if they are not restricted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'getContentStateSettings',
      responses: {
        '200': {
          description:
            'Returned if the requested space exists, and user has space admin permission.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentStateSettingsSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have space admin permission.' },
        '404': { description: 'Returned if the space with given key can not be found.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    describeRoute({
      tags: ['Content states'],
      summary: 'Get content in space with given content state',
      description:
        "Returns all content that has the provided content state in a space.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getContentsWithState',
      responses: {
        '200': {
          description: 'Returned if search was successful.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContentArraySchema)) },
          },
        },
        '400': { description: 'Returned if limit or start are out of range, stateId is omitted.' },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
        },
        '403': { description: 'Returned if user does not have space view permission.' },
        '404': { description: 'Returned if the space with given key can not be found.' },
      },
      security: [{ oAuthDefinitions: ['read:confluence-content.all'] }, { basicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'state-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          start: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    describeRoute({
      tags: ['Themes'],
      summary: 'Get space theme',
      description:
        'Returns the theme selected for a space, if one is set. If no space\ntheme is set, this means that the space is inheriting the global look\nand feel settings.\n\n**[Permissions required](https://confluence.atlassian.com/x/_AozKw)**: ‘View’ permission for the space.',
      operationId: 'getSpaceTheme',
      responses: {
        '200': {
          description: 'Returned if the requested theme is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
          },
        },
        '404': {
          description:
            'Returned if any of the following is true:\n\n- There is no space with the given key.\n- The space does not have a theme assigned to it.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    describeRoute({
      tags: ['Themes'],
      summary: 'Set space theme',
      description:
        "Sets the theme for a space. Note, if you want to reset the space theme to\nthe default Confluence theme, use the 'Reset space theme' method instead\nof this method.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'setSpaceTheme',
      responses: {
        '200': {
          description: 'Returned if the theme was set for the space.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThemeSchema)) },
          },
        },
        '403': { description: 'Returned if the theme key is invalid.', content: {} },
        '404': { description: 'Returned if there is no space with the given key.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ThemeUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    describeRoute({
      tags: ['Themes'],
      summary: 'Reset space theme',
      description:
        "Resets the space theme. This means that the space will inherit the\nglobal look and feel settings\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'resetSpaceTheme',
      responses: {
        '204': { description: 'Returned if the theme was reset for the space.', content: {} },
        '404': { description: 'Returned if there is no space with the given key.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get space watchers',
      description: 'Returns a list of watchers of a space',
      operationId: 'getWatchersForSpace',
      responses: {
        '200': {
          description: 'Returned if watchers list is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpaceWatchArraySchema)),
            },
          },
        },
        '404': { description: 'Returned if there is no space with the given key', content: {} },
      },
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['read:watcher:confluence', 'read:user:confluence'] },
      ],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    describeRoute({
      tags: ['Experimental'],
      summary: 'Get Space Labels',
      description:
        'Returns a list of labels associated with a space. Can provide a prefix as well as other filters to\nselect different types of labels.',
      operationId: 'getLabelsForSpace',
      responses: {
        '200': {
          description: 'Returned if the list of labels is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelArraySchema)) },
          },
        },
        '404': {
          description:
            'Returned if;\n- There is no space with the given space key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.Literals(['global', 'my', 'team'])),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    describeRoute({
      tags: ['Experimental'],
      summary: 'Add labels to a space',
      description:
        'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'addLabelsToSpace',
      responses: {
        '200': {
          description: 'Returned if the labels are added to the content.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelArraySchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- The body contains labels with invalid characters or too many characters.\n- The body contains too many labels.\n- The target content would contain too many labels after the operation.\n- The calling user does not have permission to edit labels.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user can view but not edit the content.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n- There is no space with the given space key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(LabelCreateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    describeRoute({
      tags: ['Experimental'],
      summary: 'Remove label from a space',
      description: '',
      operationId: 'deleteLabelFromSpace',
      responses: {
        '204': { description: 'Returned if the label was successfully deleted.', content: {} },
        '400': {
          description: 'Returned if;\n- The user does not provide a label name',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n- There is no space with the given space key.\n- The calling user does not have permission to view the space.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, prefix: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/template',
    describeRoute({
      tags: ['Template'],
      summary: 'Update content template',
      description:
        "Updates a content template. Note, blueprint templates cannot be updated\nvia the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to update a space template or 'Confluence Administrator'\nglobal permission to update a global template.",
      operationId: 'updateContentTemplate',
      responses: {
        '200': {
          description: 'Returned if the template is updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentTemplateSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if template name is null or an empty string.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user does not have permission.',
          content: {},
        },
        '404': {
          description:
            "Returned if the calling user does not have permission to update the\ntemplate or if the template doesn't exist.",
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ContentTemplateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/template',
    describeRoute({
      tags: ['Template'],
      summary: 'Create content template',
      description:
        "Creates a new content template. Note, blueprint templates cannot be created via the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to create a space template or 'Confluence Administrator'\nglobal permission to create a global template.",
      operationId: 'createContentTemplate',
      responses: {
        '200': {
          description: 'Returned if the template is created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentTemplateSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if template name is null or an empty string.',
          content: {},
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to create the\ntemplate.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ContentTemplateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/blueprint',
    describeRoute({
      tags: ['Template'],
      summary: 'Get blueprint templates',
      description:
        "Returns all templates provided by blueprints. Use this method to retrieve\nall global blueprint templates or all blueprint templates in a space.\n\nNote, all global blueprints are inherited by each space. Space blueprints\ncan be customised without affecting the global blueprints.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view blueprints for the space and permission\nto access the Confluence site ('Can use' global permission) to view global blueprints.",
      operationId: 'getBlueprintTemplates',
      responses: {
        '200': {
          description: 'Returned if the requested templates are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BlueprintTemplateArraySchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view\nblueprint templates.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/page',
    describeRoute({
      tags: ['Template'],
      summary: 'Get content templates',
      description:
        "Returns all content templates. Use this method to retrieve all global\ncontent templates or all content templates in a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
      operationId: 'getContentTemplates',
      responses: {
        '200': {
          description: 'Returned if the requested templates are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentTemplateArraySchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if the calling user does not have permission to view the\ncontent templates.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceKey: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    describeRoute({
      tags: ['Template'],
      summary: 'Get content template',
      description:
        "Returns a content template. This includes information about template,\nlike the name, the space or blueprint that the template is in, the body\nof the template, and more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
      operationId: 'getContentTemplate',
      responses: {
        '200': {
          description: 'Returned if the requested template is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContentTemplateSchema)),
            },
          },
        },
        '403': {
          description:
            'Returned if;\n\n- There is no template with the given ID.\n- The calling user does not have permission to view the template.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ contentTemplateId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['body', 'body.storage']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    describeRoute({
      tags: ['Template'],
      summary: 'Remove template',
      description:
        "Deletes a template. This results in different actions depending on the\ntype of template:\n\n- If the template is a content template, it is deleted.\n- If the template is a modified space-level blueprint template, it reverts\nto the template inherited from the global-level blueprint template.\n- If the template is a modified global-level blueprint template, it reverts\nto the default global-level blueprint template.\n\n Note, unmodified blueprint templates cannot be deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n        'Admin' permission for the space to delete a space template or 'Confluence Administrator'\n        global permission to delete a global template.",
      operationId: 'removeTemplate',
      responses: {
        '204': {
          description: 'Returned if the template has been successfully been deleted.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- There is no template with the given ID.\n- The calling user does not have permission to delete the template.',
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ contentTemplateId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user',
    describeRoute({
      tags: ['Users'],
      summary: 'Get user',
      description:
        "Returns a user. This includes information about the user, such as the\ndisplay name, account ID, profile picture, and more. The information returned may be\nrestricted by the user's profile visibility settings.\n\n**Note:** to add, edit, or delete users in your organization, see the\n[user management REST API](/cloud/admin/user-management/about/).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'Returned if the requested user is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the calling user does not have permission to view users.',
          content: {},
        },
        '404': {
          description: 'Returned if a user with the given accountId does not exist.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    describeRoute({
      tags: ['Users'],
      summary: 'Get anonymous user',
      description:
        "Returns information about how anonymous users are represented, like the\nprofile picture and display name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getAnonymousUser',
      responses: {
        '200': {
          description: 'Returned if the anonymous user representation is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAnonymousSchema)),
            },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to use\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('operations'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/current',
    describeRoute({
      tags: ['Users'],
      summary: 'Get current user',
      description:
        "Returns the currently logged-in user. This includes information about\nthe user, like the display name, userKey, account ID, profile picture,\nand more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getCurrentUser',
      responses: {
        '200': {
          description: 'Returned if the current user is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to use\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/memberof',
    describeRoute({
      tags: ['Users'],
      summary: 'Get group memberships for user',
      description:
        "Returns the groups that a user is a member of.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupMembershipsForUser',
      responses: {
        '200': {
          description: 'Returned if the requested groups are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupArrayWithLinksSchema)),
            },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to use\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/bulk',
    describeRoute({
      tags: ['Users'],
      summary: 'Get multiple users using ids',
      description:
        "Returns user details for the ids provided in the request.\nCurrently this API returns a maximum of 100 results.\nIf more than 100 account ids are passed in, then the first 100 will be returned.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getBulkUserLookup',
      responses: {
        '200': {
          description: 'Returned if, the list of users is returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkUserLookupArraySchema)),
            },
          },
        },
        '403': {
          description: 'Returned if the calling user does not have permission to use\nConfluence.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['operations', 'personalSpace', 'isExternalCollaborator']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get content watch status',
      description:
        "Returns whether a user is watching a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getContentWatchStatus',
      responses: {
        '200': {
          description: 'Returned if the requested watch status is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWatchSchema)) },
          },
        },
        '403': {
          description:
            'Returned if;\n\n- The calling user does not have permission to view the\ncontent.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No content exists for the specified `contentId`.',
          content: {},
        },
        '404': { description: 'Returned if no `contentId` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Add content watcher',
      description:
        "Adds a user as a watcher to a piece of content. Choose the user by doing\none of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addContentWatcher',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully created. No response body is\nreturned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- The calling user does not have permission to view the\ncontent.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No content exists for the specified `contentId`.',
          content: {},
        },
        '404': { description: 'Returned if no `contentId` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Remove content watcher',
      description:
        "Removes a user as a watcher from a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeContentWatcher',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully deleted. No response body is\nreturned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- The calling user does not have permission to view the\ncontent.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No content exists for the specified `contentId`.',
          content: {},
        },
        '404': { description: 'Returned if no `contentId` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-atlassian-token': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no-check')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get label watch status',
      description:
        "Returns whether a user is watching a label. Choose the user by doing one\nof the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'isWatchingLabel',
      responses: {
        '200': {
          description: 'Returned if the requested watch status is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWatchSchema)) },
          },
        },
        '403': {
          description:
            'Returned if;\n\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator.\n- No label exists for the specified `labelName`.',
          content: {},
        },
        '404': { description: 'Returned if no `labelName` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Add label watcher',
      description:
        "Adds a user as a watcher to a label. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addLabelWatcher',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully created. No response body is\nreturned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator.\n- No label exists for the specified `labelName`.',
          content: {},
        },
        '404': { description: 'Returned if no `labelName` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-atlassian-token': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no-check')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Remove label watcher',
      description:
        "Removes a user as a watcher from a label. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeLabelWatcher',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully deleted. No response body is\nreturned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator.\n- No label exists for the specified `labelName`.',
          content: {},
        },
        '404': { description: 'Returned if no `labelName` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Get space watch status',
      description:
        "Returns whether a user is watching a space. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'isWatchingSpace',
      responses: {
        '200': {
          description: 'Returned if the requested watch status is returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserWatchSchema)) },
          },
        },
        '403': {
          description:
            'Returned if;\n\n- The calling user does not have permission to view the\nspace.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No space exists for the specified `spaceKey`.',
          content: {},
        },
        '404': { description: 'Returned if no `spaceKey` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Add space watcher',
      description:
        "Adds a user as a watcher to a space. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addSpaceWatcher',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully created. No response body is\nreturned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- The calling user does not have permission to view the\nspace.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No space exists for the specified `spaceKey`.',
          content: {},
        },
        '404': { description: 'Returned if no `spaceKey` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-atlassian-token': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no-check')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    describeRoute({
      tags: ['Content watches'],
      summary: 'Remove space watch',
      description:
        "Removes a user as a watcher from a space. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeSpaceWatch',
      responses: {
        '204': {
          description:
            'Returned if the watcher was successfully deleted. No response body is returned.',
          content: {},
        },
        '403': {
          description:
            'Returned if;\n\n- The `X-Atlassian-Token: no-check` header is not specified.\n- The calling user does not have permission to view the space.\n- A user is specified via a query parameter and the calling user is\nnot a Confluence administrator or space administrator.\n- No space exists for the specified `spaceKey`.',
          content: {},
        },
        '404': { description: 'Returned if no `spaceKey` is specified.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ spaceKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email',
    describeRoute({
      tags: ['Users'],
      summary: 'Get user email address',
      description:
        "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getPrivacyUnsafeUserEmail',
      responses: {
        '200': {
          description: "Returned if the requested user's email is returned.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountIdEmailRecordSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if the calling app is not approved to use this API.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '404': {
          description: 'Returned if a user with the given accountId does not exist.',
          content: {},
        },
        '501': { description: 'Indicates that the API is not currently enabled.', content: {} },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email/bulk',
    describeRoute({
      tags: ['Users'],
      summary: 'Get user email addresses in batch',
      description:
        "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\nAny accounts which are not available will not be included in the result.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getPrivacyUnsafeUserEmailBulk',
      responses: {
        '200': {
          description: 'Returned if the request is successful.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountIdEmailRecordArraySchema)),
            },
          },
        },
        '400': {
          description: 'Returned if the calling app is not approved to use this API.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing\nfrom the request.',
          content: {},
        },
        '501': { description: 'Indicates that the API is not currently enabled.', content: {} },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    describeRoute({
      tags: ['Dynamic modules'],
      summary: 'Get modules',
      description:
        'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'getModules',
      responses: {
        '200': {
          description: 'Returned if the request is successful.',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ConnectModulesSchema)) } },
        },
        '401': {
          description: 'Returned if the call is not from a Connect app.',
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(DynamicModulesErrorMessageSchema)),
            },
            message: { example: 'The request is not from a Connect app.' },
          },
        },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    describeRoute({
      tags: ['Dynamic modules'],
      summary: 'Register modules',
      description:
        'Registers a list of modules. For the list of modules that support dynamic registration, see [Dynamic modules](https://developer.atlassian.com/cloud/confluence/dynamic-modules/).\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'registerModules',
      responses: {
        '200': { description: 'Returned if the request is successful.', content: {} },
        '400': {
          description:
            'Returned if:\n* any of the provided modules is invalid. For example, required properties are missing.\n* any of the modules conflict with registered dynamic modules or modules defined in the app descriptor. For example, there are duplicate keys.\n\nDetails of the issues encountered are included in the error message.',
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(DynamicModulesErrorMessageSchema)),
            },
            message: {
              example:
                'Installation failed. The app com.example.app.key has duplicate module keys: [module-key]. Please contact the app vendor.',
            },
          },
        },
        '401': {
          description: 'Returned if the call is not from a Connect app.',
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(DynamicModulesErrorMessageSchema)),
            },
            message: { example: 'The request is not from a Connect app.' },
          },
        },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    describeRoute({
      tags: ['Dynamic modules'],
      summary: 'Remove modules',
      description:
        'Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'removeModules',
      responses: {
        '204': { description: 'Returned if the request is successful.', content: {} },
        '401': {
          description: 'Returned if the call is not from a Connect app.',
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(DynamicModulesErrorMessageSchema)),
            },
            message: { example: 'The request is not from a Connect app.' },
          },
        },
      },
      deprecated: false,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moduleKey: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    describeRoute({
      tags: ['Analytics'],
      summary: 'Get views',
      description: 'Get the total number of views a piece of content has.',
      operationId: 'getViews',
      responses: {
        '200': {
          description: 'Returns the total number of views for the content.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The content ID.',
                      }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of views for the content.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Returned if client input is invalid.' },
        '401': {
          description: 'Returned if the authentication credentials are incorrect.',
          content: {},
        },
        '403': {
          description: 'Returned if the authentication credentials are missing\nfrom the request.',
          content: {},
        },
        '404': { description: 'Returned if;\n- There is no content with the given ID.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fromDate: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    describeRoute({
      tags: ['Analytics'],
      summary: 'Get viewers',
      description: 'Get the total number of distinct viewers a piece of content has.',
      operationId: 'getViewers',
      responses: {
        '200': {
          description: 'Returns the total number of distinct viewers for the content.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The content ID.',
                      }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of distinct viewers for the content.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Returned if client input is invalid.' },
        '401': {
          description: 'Returned if the authentication credentials are incorrect.',
          content: {},
        },
        '403': {
          description: 'Returned if the authentication credentials are missing\nfrom the request.',
          content: {},
        },
        '404': { description: 'Returned if;\n- There is no content with the given ID.' },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fromDate: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    describeRoute({
      tags: ['User properties'],
      summary: 'Get user properties',
      description:
        "Returns the properties for a user as list of property keys. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUserProperties',
      responses: {
        '200': {
          description: 'Returned if the requested properties are returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPropertyKeyArraySchema)),
            },
          },
        },
        '400': {
          description: 'Returned if request has malformed syntax or userId is not a valid user id.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have the correct permissions.',
          content: {},
        },
        '404': { description: 'Returned if there is no user with the given user ID.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    describeRoute({
      tags: ['User properties'],
      summary: 'Get user property',
      description:
        "Returns the property corresponding to `key` for a user. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUserProperty',
      responses: {
        '200': {
          description: 'Returned if the requested properties are returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserPropertySchema)) },
          },
        },
        '400': {
          description:
            'Returned if;\n\n- The key is too long.\n- Request has malformed syntax or userId is not a valid user id.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have the correct permissions.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no user with the given user ID\n- There is no user property with the given key',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    describeRoute({
      tags: ['User properties'],
      summary: 'Update user property',
      description:
        "Updates a property for the given user. Note, you cannot update the key of a user property, only the value.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'updateUserProperty',
      responses: {
        '204': { description: 'Returned if the user property is updated.' },
        '400': {
          description:
            'Returned if;\n\n- The key is too long.\n- The value is empty.\n- The value is too long.\n- Request has malformed syntax or userId is not a valid user id.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have the correct permissions.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no user property with the given key.\n- There is no user with the given user id.',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserPropertyUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    describeRoute({
      tags: ['User properties'],
      summary: 'Create user property by key',
      description:
        "Creates a property for a user. For more information  about user properties, see [Confluence entity properties]\n(https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n`Note:` the number of properties which could be created per app in a tenant for each user might be\nrestricted by fixed system limits.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'createUserProperty',
      responses: {
        '201': { description: 'Returned if the user property is created.' },
        '400': {
          description:
            'Returned if;\n\n- The key is too long.\n- The value is empty.\n- The value is too long.\n- Request has malformed syntax or userId is not a valid user id.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have the correct permissions.',
          content: {},
        },
        '404': { description: 'Returned if there is no user with the given user id.', content: {} },
        '409': { description: 'Returned if the key already exists for the user.', content: {} },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserPropertyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    describeRoute({
      tags: ['User properties'],
      summary: 'Delete user property',
      description:
        "Deletes a property for the given user.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'deleteUserProperty',
      responses: {
        '204': { description: 'Returned if the user property is deleted.' },
        '400': {
          description:
            'Returned if;\n\n- The key is too long.\n- Request has malformed syntax or userId is not a valid user id.',
          content: {},
        },
        '401': {
          description:
            'Returned if the authentication credentials are incorrect or missing from the request.',
          content: {},
        },
        '403': {
          description: 'Returned if the user does not have the correct permissions.',
          content: {},
        },
        '404': {
          description:
            'Returned if;\n\n- There is no user property with the given key\n- There is no user with the given user id',
          content: {},
        },
      },
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          key: Schema.String.check(Schema.isPattern(/^[-_a-zA-Z0-9]+$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
