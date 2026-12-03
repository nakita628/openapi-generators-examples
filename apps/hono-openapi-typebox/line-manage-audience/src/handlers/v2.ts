import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAudienceGroupRequestSchema,
  CreateAudienceGroupResponseSchema,
  AddAudienceToAudienceGroupRequestSchema,
  CreateClickBasedAudienceGroupRequestSchema,
  CreateClickBasedAudienceGroupResponseSchema,
  CreateImpBasedAudienceGroupRequestSchema,
  CreateImpBasedAudienceGroupResponseSchema,
  UpdateAudienceGroupDescriptionRequestSchema,
  GetAudienceDataResponseSchema,
  GetSharedAudienceDataResponseSchema,
  AudienceGroupStatusSchema,
  AudienceGroupCreateRouteSchema,
  GetAudienceGroupsResponseSchema,
  GetSharedAudienceGroupsResponseSchema,
  ErrorResponseSchema,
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

export const v2Handler = new Hono()
  .put(
    '/v2/bot/audienceGroup/upload',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#update-upload-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'addAudienceToAudienceGroup',
      description:
        'Add user IDs or Identifiers for Advertisers (IFAs) to an audience for uploading user IDs (by JSON)',
      responses: { '202': { description: 'OK' } },
    }),
    validator('json', toStandardSchemaV1(AddAudienceToAudienceGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bot/audienceGroup/upload',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#create-upload-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'createAudienceGroup',
      description: 'Create audience for uploading user IDs (by JSON)',
      responses: {
        '202': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAudienceGroupResponseSchema)),
              example: {
                audienceGroupId: 1234567890123,
                createRoute: 'MESSAGING_API',
                type: 'UPLOAD',
                description: 'audienceGroupName_01',
                created: 1613698278,
                permission: 'READ_WRITE',
                expireTimestamp: 1629250278,
                isIfaAudience: false,
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAudienceGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bot/audienceGroup/upload/byFile',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#update-upload-audience-group-by-file',
      },
      servers: [{ url: 'https://api-data.line.me' }],
      tags: ['manage-audience-blob'],
      operationId: 'addUserIdsToAudience',
      description:
        'Add user IDs or Identifiers for Advertisers (IFAs) to an audience for uploading user IDs (by file).',
      responses: { '202': { description: 'OK' } },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            audienceGroupId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ description: 'The audience ID.', pattern: '^-?\\d+$' }),
                    (value) => BigInt(value) >= -9223372036854775808n,
                    () => 'must be >= -9223372036854775808',
                  ),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
              )
                .Decode((value) => BigInt(value))
                .Encode((value) => String(value)),
            ),
            uploadDescription: Type.Optional(
              Type.String({ description: 'The description to register with the job' }),
            ),
            file: Type.String({
              description:
                'A text file with one user ID or IFA entered per line. Specify text/plain as Content-Type. Max file number: 1\nMax number: 1,500,000\n',
            }),
          },
          { description: 'Request of the addUserIdsToAudience' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bot/audienceGroup/upload/byFile',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#create-upload-audience-group-by-file',
      },
      servers: [{ url: 'https://api-data.line.me' }],
      tags: ['manage-audience-blob'],
      operationId: 'createAudienceForUploadingUserIds',
      description: 'Create audience for uploading user IDs (by file).',
      responses: {
        '202': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAudienceGroupResponseSchema)),
              example: {
                audienceGroupId: 1234567890123,
                createRoute: 'MESSAGING_API',
                type: 'UPLOAD',
                description: 'audienceGroupName_01',
                created: 1613700237,
                permission: 'READ_WRITE',
                expireTimestamp: 1629252237,
                isIfaAudience: false,
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({
                maxLength: 120,
                description:
                  "The audience's name. This is case-insensitive, meaning AUDIENCE and audience are considered identical.\nMax character limit: 120\n",
              }),
            ),
            isIfaAudience: Type.Optional(
              Codec(
                Type.String({
                  description:
                    'To specify recipients by IFAs: set `true`.\nTo specify recipients by user IDs: set `false` or omit isIfaAudience property.\n',
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            uploadDescription: Type.Optional(
              Type.String({
                description: 'The description to register for the job (in `jobs[].description`).\n',
              }),
            ),
            file: Type.String({
              description:
                'A text file with one user ID or IFA entered per line. Specify text/plain as Content-Type. Max file number: 1\nMax number: 1,500,000\n',
            }),
          },
          { description: 'Request for createAudienceForUploadingUserIds' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bot/audienceGroup/click',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#create-click-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'createClickBasedAudienceGroup',
      description: 'Create audience for click-based retargeting',
      responses: {
        '202': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateClickBasedAudienceGroupResponseSchema)),
              example: {
                audienceGroupId: 1234567890123,
                createRoute: 'MESSAGING_API',
                type: 'CLICK',
                description: 'audienceGroupName_01',
                created: 1613705240,
                permission: 'READ_WRITE',
                expireTimestamp: 1629257239,
                isIfaAudience: false,
                requestId: 'bb9744f9-47fa-4a29-941e-1234567890ab',
                clickUrl: 'https://developers.line.biz/',
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateClickBasedAudienceGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bot/audienceGroup/imp',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#create-imp-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'createImpBasedAudienceGroup',
      description: 'Create audience for impression-based retargeting',
      responses: {
        '202': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateImpBasedAudienceGroupResponseSchema)),
              example: {
                audienceGroupId: 1234567890123,
                createRoute: 'MESSAGING_API',
                type: 'IMP',
                description: 'audienceGroupName_01',
                created: 1613707097,
                permission: 'READ_WRITE',
                expireTimestamp: 1629259095,
                isIfaAudience: false,
                requestId: 'bb9744f9-47fa-4a29-941e-1234567890ab',
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateImpBasedAudienceGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bot/audienceGroup/:audienceGroupId/updateDescription',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#set-description-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'updateAudienceGroupDescription',
      description: 'Renames an existing audience.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          audienceGroupId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAudienceGroupDescriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bot/audienceGroup/:audienceGroupId',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#get-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'getAudienceData',
      description: 'Gets audience data.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAudienceDataResponseSchema)),
              examples: {
                UPLOADING_USER_IDS: {
                  summary: 'Example of an audience used for uploading user IDs',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 1234567890123,
                      createRoute: 'OA_MANAGER',
                      type: 'UPLOAD',
                      description: 'audienceGroupName_01',
                      status: 'READY',
                      audienceCount: 1887,
                      created: 1608617466,
                      permission: 'READ',
                      isIfaAudience: false,
                      expireTimestamp: 1624342266,
                    },
                    jobs: [
                      {
                        audienceGroupJobId: 12345678,
                        audienceGroupId: 1234567890123,
                        description: 'audience_list.txt',
                        type: 'DIFF_ADD',
                        status: 'FINISHED',
                        failedType: 'AUDIENCE_GROUP_AUDIENCE_INSUFFICIENT',
                        audienceCount: 0,
                        created: 1608617472,
                        jobStatus: 'FINISHED',
                      },
                    ],
                  },
                },
                CLICK_BASED: {
                  summary: 'Example of an audience used for click-based retargeting',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 1234567890987,
                      createRoute: 'OA_MANAGER',
                      type: 'CLICK',
                      description: 'audienceGroupName_02',
                      status: 'IN_PROGRESS',
                      audienceCount: 8619,
                      created: 1611114828,
                      permission: 'READ',
                      isIfaAudience: false,
                      expireTimestamp: 1626753228,
                      requestId: 'c10c3d86-f565-...',
                      clickUrl: 'https://example.com/',
                    },
                    jobs: [],
                  },
                },
                APP_EVENTS: {
                  summary: 'Example of an audience used for app events',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 2345678909876,
                      createRoute: 'AD_MANAGER',
                      type: 'APP_EVENT',
                      description: 'audienceGroupName_03',
                      status: 'READY',
                      audienceCount: 8619,
                      created: 1608619802,
                      permission: 'READ',
                      activated: 1610068515,
                      inactiveTimestamp: 1625620516,
                      isIfaAudience: false,
                    },
                    jobs: [],
                    adaccount: { name: 'Ad Account Name' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: {
                message: 'audience group not found',
                details: [{ message: 'AUDIENCE_GROUP_NOT_FOUND' }],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          audienceGroupId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/bot/audienceGroup/:audienceGroupId',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#delete-audience-group',
      },
      tags: ['manage-audience'],
      operationId: 'deleteAudienceGroup',
      description: 'Delete audience',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          audienceGroupId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bot/audienceGroup/list',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#get-audience-groups',
      },
      tags: ['manage-audience'],
      operationId: 'getAudienceGroups',
      description: 'Gets data for more than one audience.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAudienceGroupsResponseSchema)),
              examples: {
                TWO_AUDIENCES: {
                  summary:
                    'Example of when there are two audiences that match the specified filter',
                  value: {
                    audienceGroups: [
                      {
                        audienceGroupId: 1234567890123,
                        createRoute: 'OA_MANAGER',
                        type: 'CLICK',
                        description: 'audienceGroupName_01',
                        status: 'IN_PROGRESS',
                        audienceCount: 8619,
                        created: 1611114828,
                        permission: 'READ',
                        isIfaAudience: false,
                        expireTimestamp: 1626753228,
                        requestId: 'c10c3d86-f565-...',
                        clickUrl: 'https://example.com/',
                      },
                      {
                        audienceGroupId: 2345678901234,
                        createRoute: 'AD_MANAGER',
                        type: 'APP_EVENT',
                        description: 'audienceGroupName_02',
                        status: 'READY',
                        audienceCount: 3368,
                        created: 1608619802,
                        permission: 'READ',
                        activated: 1610068515,
                        inactiveTimestamp: 1625620516,
                        isIfaAudience: false,
                      },
                    ],
                    hasNextPage: false,
                    totalCount: 2,
                    readWriteAudienceGroupTotalCount: 0,
                    size: 40,
                    page: 1,
                  },
                },
                NO_AUDIENCE: {
                  summary: 'Example of when there is no audience that matches the specified filter',
                  value: {
                    audienceGroups: [],
                    hasNextPage: false,
                    totalCount: 0,
                    readWriteAudienceGroupTotalCount: 0,
                    size: 40,
                    page: 1,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
          description: Type.Optional(Type.String()),
          status: Type.Optional(AudienceGroupStatusSchema),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['20'], pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 40n,
                () => 'must be <= 40',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          includesExternalPublicGroups: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createRoute: Type.Optional(AudienceGroupCreateRouteSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bot/audienceGroup/shared/:audienceGroupId',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#get-shared-audience',
      },
      tags: ['manage-audience'],
      operationId: 'getSharedAudienceData',
      description: 'Gets audience data.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSharedAudienceDataResponseSchema)),
              examples: {
                UPLOADING_USER_IDS: {
                  summary: 'Example of an audience used for uploading user IDs',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 1234567890123,
                      createRoute: 'OA_MANAGER',
                      type: 'UPLOAD',
                      description: 'audienceGroupName_01',
                      status: 'READY',
                      audienceCount: 1887,
                      created: 1608617466,
                      permission: 'READ',
                      isIfaAudience: false,
                      expireTimestamp: 1624342266,
                    },
                    jobs: [
                      {
                        audienceGroupJobId: 12345678,
                        audienceGroupId: 1234567890123,
                        description: 'audience_list.txt',
                        type: 'DIFF_ADD',
                        status: 'FINISHED',
                        failedType: 'AUDIENCE_GROUP_AUDIENCE_INSUFFICIENT',
                        audienceCount: 0,
                        created: 1608617472,
                        jobStatus: 'FINISHED',
                      },
                    ],
                  },
                },
                CLICK_BASED: {
                  summary: 'Example of an audience used for click-based retargeting',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 1234567890987,
                      createRoute: 'OA_MANAGER',
                      type: 'CLICK',
                      description: 'audienceGroupName_02',
                      status: 'IN_PROGRESS',
                      audienceCount: 8619,
                      created: 1611114828,
                      permission: 'READ',
                      isIfaAudience: false,
                      expireTimestamp: 1626753228,
                      requestId: 'c10c3d86-f565-...',
                      clickUrl: 'https://example.com/',
                    },
                    jobs: [],
                  },
                },
                APP_EVENTS: {
                  summary: 'Example of an audience used for app events',
                  value: {
                    audienceGroup: {
                      audienceGroupId: 2345678909876,
                      createRoute: 'AD_MANAGER',
                      type: 'APP_EVENT',
                      description: 'audienceGroupName_03',
                      status: 'READY',
                      audienceCount: 8619,
                      created: 1608619802,
                      permission: 'READ',
                      activated: 1610068515,
                      inactiveTimestamp: 1625620516,
                      isIfaAudience: false,
                    },
                    jobs: [],
                    owner: { serviceType: 'lap', id: 'A012345678', name: 'Ad Account Name' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              example: {
                message: 'audience group not found',
                details: [{ message: 'AUDIENCE_GROUP_NOT_FOUND' }],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          audienceGroupId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bot/audienceGroup/shared/list',
    describeRoute({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#get-shared-audience-list',
      },
      tags: ['manage-audience'],
      operationId: 'getSharedAudienceGroups',
      description:
        'Gets data for more than one audience, including those shared by the Business Manager.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSharedAudienceGroupsResponseSchema)),
              examples: {
                TWO_AUDIENCES: {
                  summary:
                    'Example of when there are two audiences that match the specified filter',
                  value: {
                    audienceGroups: [
                      {
                        audienceGroupId: 1234567890123,
                        createRoute: 'OA_MANAGER',
                        type: 'CLICK',
                        description: 'audienceGroupName_01',
                        status: 'IN_PROGRESS',
                        audienceCount: 8619,
                        created: 1611114828,
                        permission: 'READ',
                        isIfaAudience: false,
                        expireTimestamp: 1626753228,
                        requestId: 'c10c3d86-f565-...',
                        clickUrl: 'https://example.com/',
                      },
                      {
                        audienceGroupId: 2345678901234,
                        createRoute: 'AD_MANAGER',
                        type: 'APP_EVENT',
                        description: 'audienceGroupName_02',
                        status: 'READY',
                        audienceCount: 3368,
                        created: 1608619802,
                        permission: 'READ',
                        activated: 1610068515,
                        inactiveTimestamp: 1625620516,
                        isIfaAudience: false,
                      },
                    ],
                    hasNextPage: false,
                    totalCount: 2,
                    readWriteAudienceGroupTotalCount: 0,
                    size: 40,
                    page: 1,
                  },
                },
                NO_AUDIENCE: {
                  summary: 'Example of when there is no audience that matches the specified filter',
                  value: {
                    audienceGroups: [],
                    hasNextPage: false,
                    totalCount: 0,
                    readWriteAudienceGroupTotalCount: 0,
                    size: 40,
                    page: 1,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
          description: Type.Optional(Type.String()),
          status: Type.Optional(AudienceGroupStatusSchema),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: ['20'], pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 40n,
                () => 'must be <= 40',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          createRoute: Type.Optional(AudienceGroupCreateRouteSchema),
          includesOwnedAudienceGroups: Type.Optional(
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
