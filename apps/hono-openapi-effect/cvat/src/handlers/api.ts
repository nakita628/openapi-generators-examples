import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AboutSchema,
  AcceptInvitationReadSchema,
  AccessTokenReadSchema,
  AccessTokenWriteRequestSchema,
  AnnotationFileRequestSchema,
  AnnotationGuideReadSchema,
  AnnotationGuideWriteRequestSchema,
  AssetReadSchema,
  BasicUserRequestSchema,
  ClientEventsSchema,
  ClientEventsRequestSchema,
  CloudStorageContentSchema,
  CloudStorageReadSchema,
  CloudStorageWriteRequestSchema,
  CommentReadSchema,
  CommentWriteRequestSchema,
  ConsensusMergeCreateRequestSchema,
  ConsensusSettingsSchema,
  CredentialsTypeEnumSchema,
  DataMetaReadSchema,
  DataRequestSchema,
  DataResponseSchema,
  DatasetFileRequestSchema,
  DatasetFormatsSchema,
  EventsSchema,
  FileInfoSchema,
  FrameSelectionMethodSchema,
  FunctionCallSchema,
  FunctionCallRequestSchema,
  InvitationReadSchema,
  InvitationWriteRequestSchema,
  IssueReadSchema,
  IssueWriteRequestSchema,
  JobReadSchema,
  JobValidationLayoutReadSchema,
  JobWriteRequestSchema,
  LabelSchema,
  LabeledDataSchema,
  LabeledDataRequestSchema,
  LoginSerializerExRequestSchema,
  MembershipReadSchema,
  MetaUserSchema,
  OnlineFunctionCallRequestSchema,
  OrganizationReadSchema,
  OrganizationWriteRequestSchema,
  PaginatedAccessTokenReadListSchema,
  PaginatedAnnotationConflictListSchema,
  PaginatedCloudStorageReadListSchema,
  PaginatedCommentReadListSchema,
  PaginatedConsensusSettingsListSchema,
  PaginatedInvitationReadListSchema,
  PaginatedIssueReadListSchema,
  PaginatedJobReadListSchema,
  PaginatedLabelListSchema,
  PaginatedMembershipReadListSchema,
  PaginatedMetaUserListSchema,
  PaginatedOrganizationReadListSchema,
  PaginatedProjectReadListSchema,
  PaginatedQualityReportListSchema,
  PaginatedQualityRequirementListItemListSchema,
  PaginatedQualitySettingsListSchema,
  PaginatedRequestListSchema,
  PaginatedTaskReadListSchema,
  PaginatedUserGrowthDataListSchema,
  PaginatedWebhookDeliveryReadListSchema,
  PaginatedWebhookReadListSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedAccessTokenWriteRequestSchema,
  PatchedAnnotationGuideWriteRequestSchema,
  PatchedCloudStorageWriteRequestSchema,
  PatchedCommentWriteRequestSchema,
  PatchedConsensusSettingsRequestSchema,
  PatchedDataMetaWriteRequestSchema,
  PatchedIssueWriteRequestSchema,
  PatchedJobDataMetaWriteRequestSchema,
  PatchedJobValidationLayoutWriteRequestSchema,
  PatchedJobWriteRequestSchema,
  PatchedLabelRequestSchema,
  PatchedLabeledDataRequestSchema,
  PatchedMembershipWriteRequestSchema,
  PatchedOrganizationWriteRequestSchema,
  PatchedProjectWriteRequestSchema,
  PatchedQualityRequirementRequestSchema,
  PatchedQualitySettingsRequestSchema,
  PatchedTaskValidationLayoutWriteRequestSchema,
  PatchedTaskWriteRequestSchema,
  PatchedUserGrowthDataRequestSchema,
  PatchedUserRequestSchema,
  PatchedWebhookWriteRequestSchema,
  PluginsSchema,
  ProjectFileRequestSchema,
  ProjectReadSchema,
  ProjectWriteRequestSchema,
  ProviderTypeEnumSchema,
  QualityReportSchema,
  QualityReportConfusionMatrixSchema,
  QualityReportCreateRequestSchema,
  QualityRequirementSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementRequestSchema,
  QualitySettingsSchema,
  QualitySettingsRequestSchema,
  RegisterSerializerExSchema,
  RegisterSerializerExRequestSchema,
  RequestSchema,
  RestAuthDetailSchema,
  RqIdSchema,
  RqStatusSchema,
  ShapeTypeSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  TaskFileRequestSchema,
  TaskReadSchema,
  TaskValidationLayoutReadSchema,
  TaskWriteRequestSchema,
  TokenSchema,
  UserGrowthDataSchema,
  ValidationModeSchema,
  WebhookDeliveryReadSchema,
  WebhookReadSchema,
  WebhookWriteRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/assets',
    describeRoute({
      operationId: 'assets_create',
      summary: 'Create an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guide_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          file: Schema.instanceOf(File).annotate({ writeOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:uuid',
    describeRoute({
      operationId: 'assets_retrieve',
      summary: 'Get an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Asset file' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:uuid',
    describeRoute({
      operationId: 'assets_destroy',
      summary: 'Delete an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The asset has been deleted' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens',
    describeRoute({
      operationId: 'auth_list_access_tokens',
      summary: 'List tokens',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAccessTokenReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          read_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/access_tokens',
    describeRoute({
      operationId: 'auth_create_access_tokens',
      summary: 'Create a token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AccessTokenWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_retrieve_access_tokens',
      summary: 'Get token details',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_destroy_access_tokens',
      summary: 'Revoke token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The token was successfully revoked' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_partial_update_access_tokens',
      summary: 'Update a token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedAccessTokenWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens/self',
    describeRoute({
      operationId: 'auth_retrieve_access_tokens_self',
      description:
        'Get details of the token used for the current request.\nThis endpoint is only allowed if the request is performed using an access token.\n',
      summary: 'Get current token details',
      tags: ['auth'],
      security: [{ accessTokenAuth: [] }],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/login',
    describeRoute({
      operationId: 'auth_create_login',
      description:
        "Check the credentials and return the REST Token\nif the credentials are valid and authenticated.\nIf email verification is enabled and the user has the unverified email,\nan email with a confirmation link will be sent.\nCalls Django Auth login method to register User ID\nin Django session framework.\n\nAccept the following POST parameters: username, email, password\nReturn the REST Framework Token Object's key.",
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoginSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/logout',
    describeRoute({
      operationId: 'auth_create_logout',
      description:
        'Calls Django logout method and delete the Token object\nassigned to the current User object.\n\nAccepts/Returns nothing.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/change',
    describeRoute({
      operationId: 'auth_create_password_change',
      description:
        'Calls Django Auth SetPasswordForm save method.\n\nAccepts the following POST parameters: new_password1, new_password2\nReturns the success/fail message.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/reset',
    describeRoute({
      operationId: 'auth_create_password_reset',
      description:
        'Calls Django Auth PasswordResetForm save method.\n\nAccepts the following POST parameters: email\nReturns the success/fail message.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordResetSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/reset/confirm',
    describeRoute({
      operationId: 'auth_create_password_reset_confirm',
      description:
        "Password reset e-mail link is confirmed, therefore\nthis resets the user's password.\n\nAccepts the following POST parameters: token, uid,\n    new_password1, new_password2\nReturns the success/fail message.",
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordResetConfirmRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/register',
    describeRoute({
      operationId: 'auth_create_register',
      description:
        'Registers a new user.\n\nAccepts the following POST parameters: username, email, password1, password2.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisterSerializerExSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/rules',
    describeRoute({
      operationId: 'auth_retrieve_rules',
      tags: ['auth'],
      security: [{}],
      responses: { '200': { description: 'No response body' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages',
    describeRoute({
      operationId: 'cloudstorages_list',
      summary: 'List cloud storages',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCloudStorageReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials_type: Schema.optionalKey(
            Schema.Literals([
              'KEY_SECRET_KEY_PAIR',
              'ACCOUNT_NAME_TOKEN_PAIR',
              'KEY_FILE_PATH',
              'ANONYMOUS_ACCESS',
              'CONNECTION_STRING',
            ]),
          ),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          provider_type: Schema.optionalKey(
            Schema.Literals(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
          ),
          resource: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cloudstorages',
    describeRoute({
      operationId: 'cloudstorages_create',
      summary: 'Create a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CloudStorageWriteRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_type: ProviderTypeEnumSchema,
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 222, {
              expected: 'a string of at most 222 characters',
            }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          owner: Schema.optionalKey(BasicUserRequestSchema),
          credentials_type: CredentialsTypeEnumSchema,
          session_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 440, {
                expected: 'a string of at most 440 characters',
              }),
            ),
          ),
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 24, {
                expected: 'a string of at most 24 characters',
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          connection_string: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          key_file: Schema.optionalKey(Schema.instanceOf(File)),
          specific_attributes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          manifests: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_retrieve',
      summary: 'Get cloud storage details',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_destroy',
      summary: 'Delete a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The cloud storage has been removed' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_partial_update',
      summary: 'Update a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedCloudStorageWriteRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_type: Schema.optionalKey(ProviderTypeEnumSchema),
          resource: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 222, {
                expected: 'a string of at most 222 characters',
              }),
            ),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(BasicUserRequestSchema),
          credentials_type: Schema.optionalKey(CredentialsTypeEnumSchema),
          session_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 440, {
                expected: 'a string of at most 440 characters',
              }),
            ),
          ),
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 24, {
                expected: 'a string of at most 24 characters',
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          connection_string: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          key_file: Schema.optionalKey(Schema.instanceOf(File)),
          specific_attributes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          manifests: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/actions',
    describeRoute({
      operationId: 'cloudstorages_retrieve_actions',
      description:
        "Method return allowed actions for cloud storage. It's required for reading/writing",
      summary: 'Get allowed actions for a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Cloud Storage actions (GET | PUT | DELETE)',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/content-v2',
    describeRoute({
      operationId: 'cloudstorages_retrieve_content_v2',
      summary: 'Get cloud storage content',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudStorageContentSchema)),
            },
          },
          description: 'A manifest content',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          manifest_path: Schema.optionalKey(Schema.String),
          next_token: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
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
          prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/preview',
    describeRoute({
      operationId: 'cloudstorages_retrieve_preview',
      summary: 'Get a preview image for a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Cloud Storage preview' },
        '400': { description: 'Failed to get cloud storage preview' },
        '404': { description: 'Cloud Storage preview not found' },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/status',
    describeRoute({
      operationId: 'cloudstorages_retrieve_status',
      summary: 'Get the status of a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Literals(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN'])),
              ),
            },
          },
          description: 'Cloud Storage Status',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    describeRoute({
      operationId: 'comments_list',
      summary: 'List comments',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCommentReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          frame_id: Schema.optionalKey(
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
          issue_id: Schema.optionalKey(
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
          job_id: Schema.optionalKey(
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
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments',
    describeRoute({
      operationId: 'comments_create',
      summary: 'Create a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CommentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_retrieve',
      summary: 'Get comment details',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_destroy',
      summary: 'Delete a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The comment has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_partial_update',
      summary: 'Update a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedCommentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consensus/merges',
    describeRoute({
      operationId: 'consensus_create_merge',
      summary: 'Create a consensus merge',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description:
            'A consensus merge request has been enqueued, the request id is returned.\nThe request status can be checked by using common requests API: GET /api/requests/<rq_id>\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConsensusMergeCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings',
    describeRoute({
      operationId: 'consensus_list_settings',
      summary: 'List consensus settings instances',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedConsensusSettingsListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings/:id',
    describeRoute({
      operationId: 'consensus_retrieve_settings',
      summary: 'Get consensus settings instance details',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsensusSettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consensus/settings/:id',
    describeRoute({
      operationId: 'consensus_partial_update_settings',
      summary: 'Update a consensus settings instance',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsensusSettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedConsensusSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    describeRoute({
      operationId: 'events_list',
      description: 'The log is returned in the CSV format.',
      summary: 'Get an event log',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      deprecated: true,
      responses: {
        '200': { description: 'Download of file started' },
        '201': { description: 'CSV log file is ready for downloading' },
        '202': { description: 'Creating a CSV log file has been started' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literal('download')),
          filename: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          job_id: Schema.optionalKey(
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
          org_id: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          query_id: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events',
    describeRoute({
      operationId: 'events_create',
      description: 'Sends logs to the Clickhouse if it is connected',
      summary: 'Log client events',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientEventsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientEventsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events/export',
    describeRoute({
      operationId: 'events_create_export',
      summary: 'Initiate a process to export events',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          job_id: Schema.optionalKey(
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
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          org_id: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          task_id: Schema.optionalKey(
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
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/growth',
    describeRoute({
      operationId: 'growth_list',
      summary: 'List growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedUserGrowthDataListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/growth/:id',
    describeRoute({
      operationId: 'growth_retrieve',
      summary: 'Get growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserGrowthDataSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/growth/:id',
    describeRoute({
      operationId: 'growth_partial_update',
      summary: 'Update growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserGrowthDataSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatchedUserGrowthDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/guides',
    describeRoute({
      operationId: 'guides_create',
      description:
        'The new guide will be bound either to a project or a task, depending on parameters.',
      summary: 'Create an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AnnotationGuideWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_retrieve',
      summary: 'Get annotation guide details',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_destroy',
      description: 'This also deletes all assets attached to the guide.',
      summary: 'Delete an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation guide has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_partial_update',
      summary: 'Update an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedAnnotationGuideWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations',
    describeRoute({
      operationId: 'invitations_list',
      summary: 'List invitations',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedInvitationReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations',
    describeRoute({
      operationId: 'invitations_create',
      summary: 'Create an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvitationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvitationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations/:key',
    describeRoute({
      operationId: 'invitations_retrieve',
      summary: 'Get invitation details',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvitationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invitations/:key',
    describeRoute({
      operationId: 'invitations_destroy',
      summary: 'Delete an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The invitation has been deleted' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/accept',
    describeRoute({
      operationId: 'invitations_accept',
      summary: 'Accept an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AcceptInvitationReadSchema)),
            },
          },
          description: 'The invitation is accepted',
        },
        '400': { description: 'The invitation is expired or already accepted' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/decline',
    describeRoute({
      operationId: 'invitations_decline',
      summary: 'Decline an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '204': { description: 'The invitation has been declined' },
        '400': { description: 'The invitation is already accepted' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/resend',
    describeRoute({
      operationId: 'invitations_resend',
      summary: 'Resend an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '204': { description: 'Invitation has been sent' },
        '400': { description: 'The invitation is already accepted' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues',
    describeRoute({
      operationId: 'issues_list',
      summary: 'List issues',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedIssueReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          frame_id: Schema.optionalKey(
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
          job_id: Schema.optionalKey(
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
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          resolved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/issues',
    describeRoute({
      operationId: 'issues_create',
      summary: 'Create an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(IssueReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IssueWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_retrieve',
      summary: 'Get issue details',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(IssueReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_destroy',
      summary: 'Delete an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The issue has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_partial_update',
      summary: 'Update an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(IssueReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedIssueWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    describeRoute({
      operationId: 'jobs_list',
      summary: 'List jobs',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedJobReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
          filter: Schema.optionalKey(Schema.String),
          media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
          mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          parent_job_id: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          project_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          stage: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'acceptance'])),
          state: Schema.optionalKey(
            Schema.Literals(['new', 'in progress', 'completed', 'rejected']),
          ),
          task_id: Schema.optionalKey(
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
          task_name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['annotation', 'ground_truth', 'replica'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs',
    describeRoute({
      operationId: 'jobs_create',
      summary: 'Create a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(JobReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JobWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_retrieve',
      summary: 'Get job details',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(JobReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_destroy',
      description:
        'Related annotations will be deleted as well.\n\nPlease note, that not every job can be removed. Currently,\nit is only available for Ground Truth and replica jobs.\n',
      summary: 'Delete a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The job has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_partial_update',
      summary: 'Update a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(JobReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedJobWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_retrieve_annotations',
      description:
        'Deprecation warning:\n\nUtilizing this endpoint to export job dataset in a specific format\nis no longer possible.\n\nConsider using new API:\n- `POST /api/jobs/<job_id>/dataset/export?save_images=True` to initiate export process\n- `GET /api/requests/<rq_id>` to check process status,\n    where `rq_id` is request id returned on initializing request\n- `GET result_url` to download a prepared file,\n    where `result_url` can be found in the response on checking status request\n',
      summary: 'Get job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
        '410': { description: 'API endpoint no longer handles dataset exporting process' },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_update_annotations',
      summary: 'Replace job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations have been replaced' } },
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
    validator('json', Schema.toStandardSchemaV1(LabeledDataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          shapes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  type: ShapeTypeSchema,
                  occluded: Schema.String.check(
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
                  outside: Schema.String.check(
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
                  z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  rotation: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  points: Schema.optionalKey(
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
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          score: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          tracks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  shapes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                        }),
                      ),
                    ),
                  ),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          shapes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  type: ShapeTypeSchema,
                                  occluded: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  outside: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  z_order: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  rotation: Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  )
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
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(360),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  points: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  attributes: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          spec_id: Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                          value: Schema.String.check(
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 4096,
                                              { expected: 'a string of at most 4096 characters' },
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                                  id: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.NullOr(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                      ),
                                    ),
                                  ),
                                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                                }),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          intervals: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                    .annotate({ description: 'Must be within the task frame bounds.' }),
                  stop: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Exclusive interval end. May be one greater than the task stop frame.',
                  }),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_create_annotations',
      description:
        '\nThe request POST /api/jobs/id/annotations initiates a background process to import annotations into a job.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import annotations into a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': { description: 'Uploading has finished' },
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          import_mode: Schema.Literals(['append', 'replace']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('replace')),
          ),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          use_default_location: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(AnnotationFileRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(AnnotationFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_destroy_annotations',
      summary: 'Delete job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_partial_update_annotations',
      summary: 'Update job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations successfully uploaded' } },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['create', 'delete', 'update']) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedLabeledDataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          shapes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  type: ShapeTypeSchema,
                  occluded: Schema.String.check(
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
                  outside: Schema.String.check(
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
                  z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  rotation: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  points: Schema.optionalKey(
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
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          score: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          tracks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  shapes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                        }),
                      ),
                    ),
                  ),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          shapes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  type: ShapeTypeSchema,
                                  occluded: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  outside: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  z_order: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  rotation: Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  )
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
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(360),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  points: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  attributes: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          spec_id: Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                          value: Schema.String.check(
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 4096,
                                              { expected: 'a string of at most 4096 characters' },
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                                  id: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.NullOr(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                      ),
                                    ),
                                  ),
                                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                                }),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          intervals: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                    .annotate({ description: 'Must be within the task frame bounds.' }),
                  stop: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Exclusive interval end. May be one greater than the task stop frame.',
                  }),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data',
    describeRoute({
      operationId: 'jobs_retrieve_data',
      summary: 'Get data of a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Data of a specific type',
        },
        '206': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Partial chunk data',
        },
        '416': {
          headers: {
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
          },
          description: 'Requested range is not satisfiable',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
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
          number: Schema.optionalKey(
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
          quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
          type: Schema.Literals(['chunk', 'context_image', 'frame']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data/meta',
    describeRoute({
      operationId: 'jobs_retrieve_data_meta',
      summary: 'Get metainformation for media files in a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/data/meta',
    describeRoute({
      operationId: 'jobs_partial_update_data_meta',
      summary: 'Update metainformation for media files in a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedJobDataMetaWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/dataset/export',
    describeRoute({
      operationId: 'jobs_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting is already in progress',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.String.check(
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
    '/api/jobs/:id/preview',
    describeRoute({
      operationId: 'jobs_retrieve_preview',
      summary: 'Get a preview image for a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Job image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
      },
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
      Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/validation_layout',
    describeRoute({
      operationId: 'jobs_retrieve_validation_layout',
      summary: 'Allows getting current validation configuration',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(JobValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/jobs/:id/validation_layout',
    describeRoute({
      operationId: 'jobs_partial_update_validation_layout',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      summary: 'Allows updating current validation configuration',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(JobValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedJobValidationLayoutWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels',
    describeRoute({
      operationId: 'labels_list',
      summary: 'List labels',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedLabelListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          parent: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
          type: Schema.optionalKey(
            Schema.Literals([
              'any',
              'cuboid',
              'ellipse',
              'mask',
              'points',
              'polygon',
              'polyline',
              'rectangle',
              'skeleton',
              'interval',
              'tag',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_retrieve',
      summary: 'Get label details',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_destroy',
      description: 'To delete a sublabel, please use the PATCH method of the parent label.',
      summary: 'Delete a label',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The label has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_partial_update',
      description: 'To modify a sublabel, please use the PATCH method of the parent label.',
      summary: 'Update a label',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/functions',
    describeRoute({
      operationId: 'lambda_list_functions',
      summary: 'Method returns a list of functions',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'No response body' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/functions/:func_id',
    describeRoute({
      operationId: 'lambda_retrieve_functions',
      summary: 'Method returns the information about the function',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Information about the function',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/functions/:func_id',
    describeRoute({
      operationId: 'lambda_create_functions',
      description:
        "Allows to execute a function for immediate computation.\n\nIntended for short-lived executions, useful for interactive calls.\n\nWhen executed for interactive annotation, the job id must be specified\nin the 'job' input field. The task id is not required in this case,\nbut if it is specified, it must match the job task id.\n",
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Returns function invocation results' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnlineFunctionCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/requests',
    describeRoute({
      operationId: 'lambda_list_requests',
      summary: 'Method returns a list of requests',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FunctionCallSchema))),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/requests',
    describeRoute({
      operationId: 'lambda_create_requests',
      summary: 'Method calls the function',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(FunctionCallSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FunctionCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/requests/:id',
    describeRoute({
      operationId: 'lambda_retrieve_requests',
      summary: 'Method returns the status of the request',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(FunctionCallSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/requests/:id',
    describeRoute({
      operationId: 'lambda_delete_requests',
      summary: 'Method cancels the request',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'No response body' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships',
    describeRoute({
      operationId: 'memberships_list',
      summary: 'List memberships',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedMembershipReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          role: Schema.optionalKey(
            Schema.Literals(['worker', 'supervisor', 'maintainer', 'owner']),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_retrieve',
      summary: 'Get membership details',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_destroy',
      summary: 'Delete a membership',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The membership has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_partial_update',
      summary: 'Update a membership',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedMembershipWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations',
    describeRoute({
      operationId: 'organizations_list',
      summary: 'List organizations',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedOrganizationReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations',
    describeRoute({
      operationId: 'organizations_create',
      summary: 'Create an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_retrieve',
      summary: 'Get organization details',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_destroy',
      summary: 'Delete an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The organization has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_partial_update',
      summary: 'Update an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedOrganizationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects',
    describeRoute({
      operationId: 'projects_list',
      summary: 'List projects',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects',
    describeRoute({
      operationId: 'projects_create',
      summary: 'Create a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_retrieve',
      summary: 'Get project details',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_destroy',
      summary: 'Delete a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The project has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_partial_update',
      summary: 'Update a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedProjectWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/backup/export',
    describeRoute({
      operationId: 'projects_create_backup_export',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initiate process to backup resource',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          lightweight: Schema.String.check(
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
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/',
    describeRoute({
      operationId: 'projects_create_dataset',
      description:
        '\nThe request POST /api/projects/id/dataset initiates a background process to import dataset into a project.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import a dataset into a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Importing has been started',
        },
        '400': { description: 'Failed to import dataset' },
        '405': { description: 'Format is not available' },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetFileRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(DatasetFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/export',
    describeRoute({
      operationId: 'projects_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting is already in progress',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.String.check(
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
    '/api/projects/:id/preview',
    describeRoute({
      operationId: 'projects_retrieve_preview',
      summary: 'Get a preview image for a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Project image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
        '404': { description: 'Project image preview not found' },
      },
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
      Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/backup/',
    describeRoute({
      operationId: 'projects_create_backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/projects/backup schedules a background job on the server\nin which the process of creating a project from the uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created project in the result_id field.\n',
      summary: 'Recreate a project from a backup',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          location: Schema.Literals(['cloud_storage', 'local']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('local')),
          ),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectFileRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(ProjectFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/conflicts',
    describeRoute({
      operationId: 'quality_list_conflicts',
      summary: 'List annotation conflicts in a quality report',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAnnotationConflictListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          frame: Schema.optionalKey(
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
          job_id: Schema.optionalKey(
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
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          report_id: Schema.optionalKey(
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
          severity: Schema.optionalKey(Schema.Literal('error')),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
          type: Schema.optionalKey(
            Schema.Literals([
              'missing_annotation',
              'extra_annotation',
              'mismatching_label',
              'mismatching_direction',
              'mismatching_attributes',
              'mismatching_groups',
              'covered_annotation',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports',
    describeRoute({
      operationId: 'quality_list_reports',
      description:
        'The "target" parameter is required when the "task_id" or "project_id"\nfilter is used.\n\nThe "parent_id" filter requires the "target" parameter. Valid parent\nreport target to requested target combinations are: task to job,\nproject to task, and project to job.\n\nPlease note that a report can be reused in several parent reports,\nbut the "parent_id" field in responses will include only the first parent report id.\nFiltering project report children with target "job" still returns all the relevant\nnested job reports, even though their response "parent_id" values refer to task reports.\n',
      summary: 'Method returns a paginated list of quality reports.',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedQualityReportListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          include_legacy: Schema.String.check(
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
          job_id: Schema.optionalKey(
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
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          parent_id: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.Literals(['job', 'project', 'task'])),
          task_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/reports',
    describeRoute({
      operationId: 'quality_create_report',
      description:
        'Deprecation warning: Utilizing this endpoint to check the computation status is no longer possible.\nConsider using common requests API: GET /api/requests/<rq_id>\n',
      summary: 'Create a quality report',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityReportSchema)),
            },
          },
          description: '',
        },
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description:
            'A quality report request has been enqueued, the request id is returned.\nThe request status can be checked at this endpoint by passing the rq_id\nas the query parameter. If the request id is specified, this response\nmeans the quality report request is queued or is being processed.\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ rq_id: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(QualityReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id',
    describeRoute({
      operationId: 'quality_retrieve_report',
      summary: 'Get quality report details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityReportSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion',
    describeRoute({
      operationId: 'quality_retrieve_report_confusion',
      summary: 'Download quality report confusion matrices',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'ZIP archive with per-requirement confusion matrices',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id/confusion/matrix',
    describeRoute({
      operationId: 'quality_retrieve_report_requirement_confusion',
      summary: 'Get a quality report requirement confusion matrix',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityReportConfusionMatrixSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'JSON confusion matrix for the requested quality requirement',
        },
        '404': { description: 'Requirement confusion matrix was not found' },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['csv', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          requirement: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/api/quality/reports/:id/data',
    describeRoute({
      operationId: 'quality_retrieve_report_data',
      summary: 'Get quality report contents',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literal('json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings',
    describeRoute({
      operationId: 'quality_list_settings',
      description:
        'Please note that child task settings are included by default\nif the "project_id" filter is used.\nIf you want to restrict results only to a specific parent type, use the "parent_type" parameter.\n',
      summary: 'List quality settings instances',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedQualitySettingsListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          inherit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          parent_type: Schema.optionalKey(Schema.Literals(['project', 'task'])),
          project_id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_retrieve_settings',
      summary: 'Get quality settings instance details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_update_settings',
      summary: 'Replace a quality settings instance',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(QualitySettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_partial_update_settings',
      summary: 'Update a quality settings instance',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedQualitySettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements',
    describeRoute({
      operationId: 'quality_list_settings_requirements',
      summary: 'List quality requirements',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedQualityRequirementListItemListSchema),
              ),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annotation_type: Schema.optionalKey(
            Schema.Literals([
              'tag',
              'rectangle',
              'skeleton',
              'skeleton_keypoint',
              'points',
              'polyline',
              'mask',
              'polygon',
              'ellipse',
            ]),
          ),
          enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          settings_id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements',
    describeRoute({
      operationId: 'quality_create_settings_requirements',
      summary: 'Create a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(QualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_retrieve_settings_requirements',
      summary: 'Get quality requirement details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_update_settings_requirements',
      summary: 'Replace a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(QualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_destroy_settings_requirements',
      summary: 'Delete a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'Requirement deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_partial_update_settings_requirements',
      summary: 'Update a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedQualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements/bulk',
    describeRoute({
      operationId: 'quality_create_settings_requirements_bulk',
      summary: 'Create a hierarchy of quality requirements',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(QualityRequirementSchema))),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(QualityRequirementBulkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/requests',
    describeRoute({
      operationId: 'requests_list',
      summary: 'List requests',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRequestListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(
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
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['queued', 'started', 'failed', 'finished'])),
          subresource: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/requests/:id',
    describeRoute({
      operationId: 'requests_retrieve',
      summary: 'Get request details',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/requests/:id/cancel',
    describeRoute({
      operationId: 'requests_create_cancel',
      summary: 'Cancel request',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'The request has been cancelled' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/schema/',
    describeRoute({
      operationId: 'schema_retrieve',
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
      tags: ['schema'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.oai.openapi': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
            'application/yaml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/vnd.oai.openapi+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(
            Schema.Literals([
              'af',
              'ar',
              'ar-dz',
              'ast',
              'az',
              'be',
              'bg',
              'bn',
              'br',
              'bs',
              'ca',
              'ckb',
              'cs',
              'cy',
              'da',
              'de',
              'dsb',
              'el',
              'en',
              'en-au',
              'en-gb',
              'eo',
              'es',
              'es-ar',
              'es-co',
              'es-mx',
              'es-ni',
              'es-ve',
              'et',
              'eu',
              'fa',
              'fi',
              'fr',
              'fy',
              'ga',
              'gd',
              'gl',
              'he',
              'hi',
              'hr',
              'hsb',
              'hu',
              'hy',
              'ia',
              'id',
              'ig',
              'io',
              'is',
              'it',
              'ja',
              'ka',
              'kab',
              'kk',
              'km',
              'kn',
              'ko',
              'ky',
              'lb',
              'lt',
              'lv',
              'mk',
              'ml',
              'mn',
              'mr',
              'ms',
              'my',
              'nb',
              'ne',
              'nl',
              'nn',
              'os',
              'pa',
              'pl',
              'pt',
              'pt-br',
              'ro',
              'ru',
              'sk',
              'sl',
              'sq',
              'sr',
              'sr-latn',
              'sv',
              'sw',
              'ta',
              'te',
              'tg',
              'th',
              'tk',
              'tr',
              'tt',
              'udm',
              'ug',
              'uk',
              'ur',
              'uz',
              'vi',
              'zh-hans',
              'zh-hant',
            ]),
          ),
          scheme: Schema.optionalKey(Schema.Literals(['json', 'yaml'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/about',
    describeRoute({
      operationId: 'server_retrieve_about',
      summary: 'Get basic CVAT information',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(AboutSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/annotation/formats',
    describeRoute({
      operationId: 'server_retrieve_annotation_formats',
      summary: 'Get supported annotation formats',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetFormatsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/plugins',
    describeRoute({
      operationId: 'server_retrieve_plugins',
      summary: 'Get enabled plugins',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PluginsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/share',
    describeRoute({
      operationId: 'server_list_share',
      summary: 'List files/directories in the mounted share',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema))),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directory: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    describeRoute({
      operationId: 'tasks_list',
      summary: 'List tasks',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTaskReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
          filter: Schema.optionalKey(Schema.String),
          media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
          mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          project_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
          subset: Schema.optionalKey(Schema.String),
          tracker_link: Schema.optionalKey(Schema.String),
          validation_mode: Schema.optionalKey(Schema.Literals(['gt', 'gt_pool'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    describeRoute({
      operationId: 'tasks_create',
      description:
        'The new task will not have any attached images or videos.\nTo attach them, use the /api/tasks/<id>/data endpoint.\n',
      summary: 'Create a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_retrieve',
      summary: 'Get task details',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_destroy',
      description: 'All attached jobs, annotations and data will be deleted as well.',
      summary: 'Delete a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The task has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_partial_update',
      summary: 'Update a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedTaskWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_retrieve_annotations',
      summary: 'Get task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Exporting without data is not allowed' },
        '410': { description: 'API endpoint no longer handles exporting process' },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_update_annotations',
      summary: 'Replace task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations have been replaced' } },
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
    validator('json', Schema.toStandardSchemaV1(LabeledDataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          shapes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  type: ShapeTypeSchema,
                  occluded: Schema.String.check(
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
                  outside: Schema.String.check(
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
                  z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  rotation: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  points: Schema.optionalKey(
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
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          score: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          tracks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  shapes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                        }),
                      ),
                    ),
                  ),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          shapes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  type: ShapeTypeSchema,
                                  occluded: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  outside: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  z_order: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  rotation: Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  )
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
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(360),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  points: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  attributes: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          spec_id: Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                          value: Schema.String.check(
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 4096,
                                              { expected: 'a string of at most 4096 characters' },
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                                  id: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.NullOr(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                      ),
                                    ),
                                  ),
                                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                                }),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          intervals: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                    .annotate({ description: 'Must be within the task frame bounds.' }),
                  stop: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Exclusive interval end. May be one greater than the task stop frame.',
                  }),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_create_annotations',
      description:
        '\nThe request POST /api/tasks/id/annotations initiates a background process to import annotations into a task.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import annotations into a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': { description: 'Uploading has finished' },
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          import_mode: Schema.Literals(['append', 'replace']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('replace')),
          ),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          use_default_location: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(AnnotationFileRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(AnnotationFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_destroy_annotations',
      summary: 'Delete task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_partial_update_annotations',
      summary: 'Update task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['create', 'delete', 'update']) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedLabeledDataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          shapes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  type: ShapeTypeSchema,
                  occluded: Schema.String.check(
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
                  outside: Schema.String.check(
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
                  z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  rotation: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  points: Schema.optionalKey(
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
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          score: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          tracks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  shapes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          type: ShapeTypeSchema,
                          occluded: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          outside: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                          z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          rotation: Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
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
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(360),
                            )
                            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          points: Schema.optionalKey(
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
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                        }),
                      ),
                    ),
                  ),
                  elements: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) => (input === 'null' ? null : input),
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.NullOr(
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
                              ),
                            ),
                          ),
                          label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          group: Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) => (input === 'null' ? null : input),
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.NullOr(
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
                                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                          source: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                          frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          attributes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  spec_id: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                  value: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4096, {
                                      expected: 'a string of at most 4096 characters',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                          shapes: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  type: ShapeTypeSchema,
                                  occluded: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  outside: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                                  z_order: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  rotation: Schema.String.check(
                                    Schema.isPattern(
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                    ),
                                  )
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
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(360),
                                    )
                                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                                  points: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  attributes: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          spec_id: Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                          value: Schema.String.check(
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 4096,
                                              { expected: 'a string of at most 4096 characters' },
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                                  id: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) => (input === 'null' ? null : input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.NullOr(
                                          Schema.String.check(
                                            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                          )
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
                                      ),
                                    ),
                                  ),
                                  frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    )
                                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                                }),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          intervals: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ),
                  ),
                  label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  group: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                  source: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                  attributes: Schema.Unknown.pipe(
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
                        Schema.Struct({
                          spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          value: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                  score: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                    .annotate({ description: 'Must be within the task frame bounds.' }),
                  stop: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.NullOr(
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
                          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Exclusive interval end. May be one greater than the task stop frame.',
                  }),
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/backup/export',
    describeRoute({
      operationId: 'tasks_create_backup_export',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initiate process to backup resource',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          lightweight: Schema.String.check(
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
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/',
    describeRoute({
      operationId: 'tasks_retrieve_data',
      summary: 'Get data of a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          description: 'Data of a specific type',
        },
        '206': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          description: 'Partial chunk data',
        },
        '416': {
          headers: {
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
          },
          description: 'Requested range is not satisfiable',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.optionalKey(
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
          quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
          type: Schema.Literals(['chunk', 'context_image', 'frame']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/data/',
    describeRoute({
      operationId: 'tasks_create_data',
      description:
        "Allows to upload data (images, video, etc.) to a task.\nSupports the TUS open file uploading protocol (https://tus.io/).\n\nSupports the following protocols:\n\n1. A single Data request\n\nand\n\n2.1. An Upload-Start request\n2.2.a. Regular TUS protocol requests (Upload-Length + Chunks)\n2.2.b. Upload-Multiple requests\n2.3. An Upload-Finish request\n\nRequests:\n- Data - POST, no extra headers or 'Upload-Start' + 'Upload-Finish' headers.\n  Contains data in the body.\n- Upload-Start - POST, has an 'Upload-Start' header. No body is expected.\n- Upload-Length - POST, has an 'Upload-Length' header (see the TUS specification)\n- Chunk - HEAD/PATCH (see the TUS specification). Sent to /data/<file id> endpoints.\n- Upload-Finish - POST, has an 'Upload-Finish' header. Can contain data in the body.\n- Upload-Multiple - POST, has an 'Upload-Multiple' header. Contains data in the body.\n\nThe 'Upload-Finish' request allows to specify the uploaded files should be ordered.\nThis may be needed if the files can be sent unordered. To state that the input files\nare sent ordered, pass an empty list of files in the 'upload_file_order' field.\nIf the files are sent unordered, the ordered file list is expected\nin the 'upload_file_order' field. It must be a list of string file paths,\nrelative to the dataset root.\n\nExample:\nfiles = [\n    \"cats/cat_1.jpg\",\n    \"dogs/dog2.jpg\",\n    \"image_3.png\",\n    ...\n]\n\nIndependently of the file declaration field used\n('client_files', 'server_files', etc.), when the 'predefined'\nsorting method is selected, the uploaded files will be ordered according\nto the '.jsonl' manifest file, if it is found in the list of files.\nFor archives (e.g. '.zip'), a manifest file ('*.jsonl') is required when using\nthe 'predefined' file ordering. Such file must be provided next to the archive\nin the list of files. Read more about manifest files here:\nhttps://docs.cvat.ai/docs/manual/advanced/dataset_manifest/\n\nAfter all data is sent, the operation status can be retrieved via\nthe `GET /api/requests/<rq_id>`, where **rq_id** is request ID returned for this request.\n\nOnce data is attached to a task, it cannot be detached or replaced.\n",
      summary: 'Attach data to a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DataResponseSchema)),
            },
          },
          description: 'Request to attach a data to a task has been accepted',
        },
      },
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
          'upload-finish': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'upload-multiple': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'upload-start': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chunk_size: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({ description: 'Maximum number of frames per chunk' }),
          ),
          image_quality: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({
                description:
                  'Image quality to use during annotation, required for image and video-based tasks',
              }),
          ),
          start_frame: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ description: 'First frame index' }),
          ),
          stop_frame: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ description: 'Last frame index' }),
          ),
          frame_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: "Frame filter. The only supported syntax is: 'step=N'" }),
          ),
          client_files: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          server_files: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          remote_files: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          use_zip_chunks: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
            }),
          server_files_exclude: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
            }),
          cloud_storage_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ).annotate({
              description:
                'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
              writeOnly: true,
            }),
          ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
            }),
          copy_data: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
            }),
          storage_method: Schema.optionalKey(StorageMethodSchema),
          sorting_method: Schema.optionalKey(SortingMethodSchema),
          filename_pattern: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
            }),
          ),
          job_file_mapping: Schema.optionalKey(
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
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
              writeOnly: true,
            }),
          ),
          upload_file_order: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
              writeOnly: true,
            }),
          ),
          validation_params: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Struct({
                    mode: ValidationModeSchema,
                    frame_selection_method: Schema.optionalKey(FrameSelectionMethodSchema),
                    random_seed: Schema.optionalKey(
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
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                        .annotate({
                          description:
                            'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                        }),
                    ),
                    frames: Schema.optionalKey(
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
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 1024, {
                                expected: 'a string of at most 1024 characters',
                              }),
                            ),
                          ),
                        ),
                      ).annotate({
                        description:
                          'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                        writeOnly: true,
                      }),
                    ),
                    frame_count: Schema.optionalKey(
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
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({
                          description:
                            'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                        }),
                    ),
                    frame_share: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                        }),
                    ),
                    frames_per_job_count: Schema.optionalKey(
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
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                        .annotate({
                          description:
                            'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                        }),
                    ),
                    frames_per_job_share: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                        }),
                    ),
                  }),
                ),
              ),
            ),
          ),
        }).annotate({
          description:
            'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/meta',
    describeRoute({
      operationId: 'tasks_retrieve_data_meta',
      summary: 'Get metainformation for media files in a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/data/meta',
    describeRoute({
      operationId: 'tasks_partial_update_data_meta',
      summary: 'Update metainformation for media files in a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedDataMetaWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/dataset/export',
    describeRoute({
      operationId: 'tasks_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Exporting is already in progress',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.String.check(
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
    '/api/tasks/:id/preview',
    describeRoute({
      operationId: 'tasks_retrieve_preview',
      summary: 'Get a preview image for a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Task image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
        '404': { description: 'Task image preview not found' },
      },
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
      Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/status',
    describeRoute({
      operationId: 'tasks_retrieve_status',
      description:
        'This method is deprecated and will be removed in one of the next releases. To check status of task creation, use new common API for managing background operations: GET /api/requests/?action=create&task_id=<task_id>',
      summary: 'Get the creation status of a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqStatusSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/validation_layout',
    describeRoute({
      operationId: 'tasks_retrieve_validation_layout',
      summary: 'Allows getting current validation configuration',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id/validation_layout',
    describeRoute({
      operationId: 'tasks_partial_update_validation_layout',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      summary: 'Allows updating current validation configuration',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedTaskValidationLayoutWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/backup/',
    describeRoute({
      operationId: 'tasks_create_backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/tasks/backup creates a background job on the server\nin which the process of a task creating from an uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created task in the result_id field.\n',
      summary: 'Recreate a task from a backup',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(RqIdSchema)),
            },
          },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(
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
          filename: Schema.optionalKey(Schema.String),
          location: Schema.Literals(['cloud_storage', 'local']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('local')),
          ),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskFileRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(TaskFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    describeRoute({
      operationId: 'users_list',
      summary: 'List users',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedMetaUserListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          last_name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    describeRoute({
      operationId: 'users_retrieve',
      summary: 'Get user details',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(MetaUserSchema)),
            },
          },
          description: '',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id',
    describeRoute({
      operationId: 'users_destroy',
      summary: 'Delete a user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The user has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:id',
    describeRoute({
      operationId: 'users_partial_update',
      summary: 'Update a user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(MetaUserSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/self',
    describeRoute({
      operationId: 'users_retrieve_self',
      description: 'Method returns an instance of a user who is currently authenticated',
      summary: 'Get details of the current user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(MetaUserSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    describeRoute({
      operationId: 'webhooks_list',
      summary: 'List webhooks',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWebhookReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          project_id: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          target_url: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['organization', 'project', 'server'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    describeRoute({
      operationId: 'webhooks_create',
      summary: 'Create a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_retrieve',
      summary: 'Get webhook details',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_update',
      summary: 'Replace a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(WebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_destroy',
      summary: 'Delete a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The webhook has been deleted' } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_partial_update',
      summary: 'Update a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', Schema.toStandardSchemaV1(PatchedWebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries',
    describeRoute({
      operationId: 'webhooks_list_deliveries',
      summary: 'List deliveries for a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWebhookDeliveryReadListSchema)),
            },
          },
          description: '',
        },
      },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries/:delivery_id',
    describeRoute({
      operationId: 'webhooks_retrieve_deliveries',
      summary: 'Get details of a webhook delivery',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookDeliveryReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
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
  .post(
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery',
    describeRoute({
      operationId: 'webhooks_create_deliveries_redelivery',
      summary: 'Redeliver a webhook delivery',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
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
  .post(
    '/api/webhooks/:id/ping',
    describeRoute({
      operationId: 'webhooks_create_ping',
      summary: 'Send a ping webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookDeliveryReadSchema)),
            },
          },
          description: '',
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/events',
    describeRoute({
      operationId: 'webhooks_retrieve_events',
      summary: 'List available webhook events',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(Schema.toStandardSchemaV1(EventsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['all', 'organization', 'project', 'server']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
