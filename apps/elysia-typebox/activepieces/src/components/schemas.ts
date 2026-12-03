import { t } from 'elysia'

export const UserSchema = t.Object(
  {
    id: t.String(),
    email: t.String(),
    firstName: t.String(),
    status: t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined }),
    externalId: t.Optional(t.Union([t.String(), t.Null()])),
    platformId: t.Optional(t.Union([t.String(), t.Null()])),
    platformRole: t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
    lastName: t.String(),
    created: t.String(),
    updated: t.String(),
    lastActiveDate: t.Optional(t.Union([t.String(), t.Null()])),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppConnectionSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    externalId: t.String(),
    displayName: t.String(),
    type: t.UnionEnum(
      [
        'OAUTH2',
        'PLATFORM_OAUTH2',
        'CLOUD_OAUTH2',
        'SECRET_TEXT',
        'BASIC_AUTH',
        'CUSTOM_AUTH',
        'NO_AUTH',
      ],
      { default: undefined },
    ),
    pieceName: t.String(),
    projectIds: t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
    platformId: t.Optional(t.Union([t.String(), t.Null()])),
    scope: t.UnionEnum(['PROJECT', 'PLATFORM'], { default: undefined }),
    status: t.UnionEnum(['ACTIVE', 'MISSING', 'ERROR'], { default: undefined }),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    owner: t.Optional(t.Union([UserSchema, t.Null()])),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    flowIds: t.Optional(t.Union([t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' })), t.Null()])),
    pieceVersion: t.String(),
    preSelectForNewProjects: t.Boolean(),
    usingSecretManager: t.Boolean(),
  },
  { additionalProperties: false },
)

export const GlobalConnectionSchema = AppConnectionSchema

export const FlowCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.created'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowUpdatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.updated'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    flowVersion: t.Object({
      id: t.String(),
      displayName: t.String(),
      flowId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    request: t.Union([
      t.Object(
        {
          type: t.Literal('MOVE_ACTION'),
          request: t.Object({
            name: t.String(),
            newParentStep: t.String(),
            stepLocationRelativeToNewParent: t.Optional(
              t.UnionEnum(
                [
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ],
                { default: undefined },
              ),
            ),
            branchIndex: t.Optional(t.Number()),
          }),
        },
        { description: 'Move Action' },
      ),
      t.Object(
        {
          type: t.Literal('CHANGE_STATUS'),
          request: t.Object({
            status: t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }),
          }),
        },
        { description: 'Change Status' },
      ),
      t.Object(
        {
          type: t.Literal('LOCK_AND_PUBLISH'),
          request: t.Object({
            status: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
          }),
        },
        { description: 'Lock and Publish' },
      ),
      t.Object(
        { type: t.Literal('USE_AS_DRAFT'), request: t.Object({ versionId: t.String() }) },
        { description: 'Copy as Draft' },
      ),
      t.Object(
        { type: t.Literal('LOCK_FLOW'), request: t.Object({}) },
        { description: 'Lock Flow' },
      ),
      t.Object(
        {
          type: t.Literal('IMPORT_FLOW'),
          request: t.Object({
            displayName: t.String(),
            trigger: t.Union([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                nextAction: t.Optional(t.Unknown()),
                lastUpdatedDate: t.String(),
                type: t.Literal('PIECE_TRIGGER'),
                settings: t.Object({
                  sampleData: t.Optional(
                    t.Object({
                      sampleDataFileId: t.Optional(t.String()),
                      sampleDataInputFileId: t.Optional(t.String()),
                      lastTestDate: t.Optional(t.String()),
                    }),
                  ),
                  propertySettings: t.Record(
                    t.String(),
                    t.Object({
                      type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                      schema: t.Optional(t.Unknown()),
                    }),
                  ),
                  customLogoUrl: t.Optional(t.String()),
                  pieceName: t.String(),
                  pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                  triggerName: t.Optional(t.String()),
                  input: t.Record(t.String(), t.Unknown()),
                }),
              }),
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                nextAction: t.Optional(t.Unknown()),
                lastUpdatedDate: t.String(),
                type: t.Literal('EMPTY'),
                settings: t.Unknown(),
              }),
            ]),
            schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
            notes: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    id: t.String(),
                    content: t.String(),
                    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
                    color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
                      default: undefined,
                    }),
                    position: t.Object({ x: t.Number(), y: t.Number() }),
                    size: t.Object({ width: t.Number(), height: t.Number() }),
                    createdAt: t.String(),
                    updatedAt: t.String(),
                  }),
                ),
                t.Null(),
              ]),
            ),
          }),
        },
        { description: 'Import Flow' },
      ),
      t.Object(
        { type: t.Literal('CHANGE_NAME'), request: t.Object({ displayName: t.String() }) },
        { description: 'Change Name' },
      ),
      t.Object(
        { type: t.Literal('DELETE_ACTION'), request: t.Object({ names: t.Array(t.String()) }) },
        { description: 'Delete Action' },
      ),
      t.Object(
        {
          type: t.Literal('UPDATE_ACTION'),
          request: t.Union([
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('CODE'),
              }),
              t.Object({
                settings: t.Object({
                  customLogoUrl: t.Optional(t.String()),
                  sourceCode: t.Object({ packageJson: t.String(), code: t.String() }),
                  input: t.Record(t.String(), t.Unknown()),
                  errorHandlingOptions: t.Optional(
                    t.Object({
                      continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                    }),
                  ),
                  useDeno: t.Optional(t.Boolean()),
                }),
              }),
            ]),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('LOOP_ON_ITEMS'),
              }),
              t.Object({
                settings: t.Object({ customLogoUrl: t.Optional(t.String()), items: t.String() }),
              }),
            ]),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('PROCESS_IN_BATCHES'),
              }),
              t.Object({
                settings: t.Object({
                  customLogoUrl: t.Optional(t.String()),
                  items: t.String(),
                  batchSize: t.Optional(t.Number({ default: 10 })),
                  timeoutSeconds: t.Optional(t.Number()),
                  errorHandlingOptions: t.Optional(
                    t.Object({
                      continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                    }),
                  ),
                }),
              }),
            ]),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('PIECE'),
              }),
              t.Object({
                settings: t.Object({
                  customLogoUrl: t.Optional(t.String()),
                  propertySettings: t.Record(
                    t.String(),
                    t.Object({
                      type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                      schema: t.Optional(t.Unknown()),
                    }),
                  ),
                  pieceName: t.String(),
                  pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                  actionName: t.Optional(t.String()),
                  input: t.Record(t.String(), t.Unknown()),
                  errorHandlingOptions: t.Optional(
                    t.Object({
                      continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                    }),
                  ),
                }),
              }),
            ]),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('ROUTER'),
              }),
              t.Object({
                settings: t.Object({
                  customLogoUrl: t.Optional(t.String()),
                  branches: t.Array(
                    t.Union([
                      t.Object({
                        conditions: t.Array(
                          t.Array(
                            t.Union([
                              t.Object({
                                firstValue: t.String(),
                                secondValue: t.String(),
                                caseSensitive: t.Optional(t.Boolean()),
                                operator: t.Optional(
                                  t.Union([
                                    t.Literal('TEXT_CONTAINS'),
                                    t.Literal('TEXT_DOES_NOT_CONTAIN'),
                                    t.Literal('TEXT_EXACTLY_MATCHES'),
                                    t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                    t.Literal('TEXT_START_WITH'),
                                    t.Literal('TEXT_DOES_NOT_START_WITH'),
                                    t.Literal('TEXT_ENDS_WITH'),
                                    t.Literal('TEXT_DOES_NOT_END_WITH'),
                                    t.Literal('LIST_CONTAINS'),
                                    t.Literal('LIST_DOES_NOT_CONTAIN'),
                                  ]),
                                ),
                              }),
                              t.Object({
                                firstValue: t.String(),
                                secondValue: t.String(),
                                operator: t.Optional(
                                  t.Union([
                                    t.Literal('NUMBER_IS_GREATER_THAN'),
                                    t.Literal('NUMBER_IS_LESS_THAN'),
                                    t.Literal('NUMBER_IS_EQUAL_TO'),
                                  ]),
                                ),
                              }),
                              t.Object({
                                firstValue: t.String(),
                                secondValue: t.String(),
                                operator: t.Optional(
                                  t.Union([
                                    t.Literal('DATE_IS_BEFORE'),
                                    t.Literal('DATE_IS_EQUAL'),
                                    t.Literal('DATE_IS_AFTER'),
                                  ]),
                                ),
                              }),
                              t.Object({
                                firstValue: t.String(),
                                operator: t.Optional(
                                  t.Union([
                                    t.Literal('EXISTS'),
                                    t.Literal('DOES_NOT_EXIST'),
                                    t.Literal('BOOLEAN_IS_TRUE'),
                                    t.Literal('BOOLEAN_IS_FALSE'),
                                    t.Literal('LIST_IS_EMPTY'),
                                    t.Literal('LIST_IS_NOT_EMPTY'),
                                  ]),
                                ),
                              }),
                            ]),
                          ),
                        ),
                        branchType: t.Literal('CONDITION'),
                        branchName: t.String(),
                      }),
                      t.Object({ branchType: t.Literal('FALLBACK'), branchName: t.String() }),
                    ]),
                  ),
                  executionType: t.UnionEnum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH'], {
                    default: undefined,
                  }),
                }),
              }),
            ]),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                skip: t.Optional(t.Boolean()),
                type: t.Literal('AI_ROUTER'),
              }),
              t.Object({
                settings: t.Object({
                  customLogoUrl: t.Optional(t.String()),
                  text: t.String(),
                  question: t.String(),
                  branches: t.Array(
                    t.Union([
                      t.Object({
                        branchType: t.Literal('CONDITION'),
                        branchName: t.String(),
                        description: t.Optional(t.String()),
                      }),
                      t.Object({
                        branchType: t.Literal('FALLBACK'),
                        branchName: t.String(),
                        description: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                  matchMode: t.Optional(
                    t.UnionEnum(['BEST_MATCH', 'ALL_MATCHES'], { default: undefined }),
                  ),
                  minConfidence: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                  model: t.Optional(t.String()),
                }),
              }),
            ]),
          ]),
        },
        { description: 'Update Action' },
      ),
      t.Object(
        {
          type: t.Literal('ADD_ACTION'),
          request: t.Object({
            parentStep: t.String(),
            stepLocationRelativeToParent: t.Optional(
              t.UnionEnum(
                [
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ],
                { default: undefined },
              ),
            ),
            branchIndex: t.Optional(t.Number()),
            action: t.Union([
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('CODE'),
                }),
                t.Object({
                  settings: t.Object({
                    customLogoUrl: t.Optional(t.String()),
                    sourceCode: t.Object({ packageJson: t.String(), code: t.String() }),
                    input: t.Record(t.String(), t.Unknown()),
                    errorHandlingOptions: t.Optional(
                      t.Object({
                        continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                        retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      }),
                    ),
                    useDeno: t.Optional(t.Boolean()),
                  }),
                }),
              ]),
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('LOOP_ON_ITEMS'),
                }),
                t.Object({
                  settings: t.Object({ customLogoUrl: t.Optional(t.String()), items: t.String() }),
                }),
              ]),
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('PROCESS_IN_BATCHES'),
                }),
                t.Object({
                  settings: t.Object({
                    customLogoUrl: t.Optional(t.String()),
                    items: t.String(),
                    batchSize: t.Optional(t.Number({ default: 10 })),
                    timeoutSeconds: t.Optional(t.Number()),
                    errorHandlingOptions: t.Optional(
                      t.Object({
                        continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                        retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      }),
                    ),
                  }),
                }),
              ]),
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('PIECE'),
                }),
                t.Object({
                  settings: t.Object({
                    customLogoUrl: t.Optional(t.String()),
                    propertySettings: t.Record(
                      t.String(),
                      t.Object({
                        type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                        schema: t.Optional(t.Unknown()),
                      }),
                    ),
                    pieceName: t.String(),
                    pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                    actionName: t.Optional(t.String()),
                    input: t.Record(t.String(), t.Unknown()),
                    errorHandlingOptions: t.Optional(
                      t.Object({
                        continueOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                        retryOnFailure: t.Optional(t.Object({ value: t.Optional(t.Boolean()) })),
                      }),
                    ),
                  }),
                }),
              ]),
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('ROUTER'),
                }),
                t.Object({
                  settings: t.Object({
                    customLogoUrl: t.Optional(t.String()),
                    branches: t.Array(
                      t.Union([
                        t.Object({
                          conditions: t.Array(
                            t.Array(
                              t.Union([
                                t.Object({
                                  firstValue: t.String(),
                                  secondValue: t.String(),
                                  caseSensitive: t.Optional(t.Boolean()),
                                  operator: t.Optional(
                                    t.Union([
                                      t.Literal('TEXT_CONTAINS'),
                                      t.Literal('TEXT_DOES_NOT_CONTAIN'),
                                      t.Literal('TEXT_EXACTLY_MATCHES'),
                                      t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      t.Literal('TEXT_START_WITH'),
                                      t.Literal('TEXT_DOES_NOT_START_WITH'),
                                      t.Literal('TEXT_ENDS_WITH'),
                                      t.Literal('TEXT_DOES_NOT_END_WITH'),
                                      t.Literal('LIST_CONTAINS'),
                                      t.Literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                t.Object({
                                  firstValue: t.String(),
                                  secondValue: t.String(),
                                  operator: t.Optional(
                                    t.Union([
                                      t.Literal('NUMBER_IS_GREATER_THAN'),
                                      t.Literal('NUMBER_IS_LESS_THAN'),
                                      t.Literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                t.Object({
                                  firstValue: t.String(),
                                  secondValue: t.String(),
                                  operator: t.Optional(
                                    t.Union([
                                      t.Literal('DATE_IS_BEFORE'),
                                      t.Literal('DATE_IS_EQUAL'),
                                      t.Literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                t.Object({
                                  firstValue: t.String(),
                                  operator: t.Optional(
                                    t.Union([
                                      t.Literal('EXISTS'),
                                      t.Literal('DOES_NOT_EXIST'),
                                      t.Literal('BOOLEAN_IS_TRUE'),
                                      t.Literal('BOOLEAN_IS_FALSE'),
                                      t.Literal('LIST_IS_EMPTY'),
                                      t.Literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: t.Literal('CONDITION'),
                          branchName: t.String(),
                        }),
                        t.Object({ branchType: t.Literal('FALLBACK'), branchName: t.String() }),
                      ]),
                    ),
                    executionType: t.UnionEnum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH'], {
                      default: undefined,
                    }),
                  }),
                }),
              ]),
              t.Intersect([
                t.Object({
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  skip: t.Optional(t.Boolean()),
                  type: t.Literal('AI_ROUTER'),
                }),
                t.Object({
                  settings: t.Object({
                    customLogoUrl: t.Optional(t.String()),
                    text: t.String(),
                    question: t.String(),
                    branches: t.Array(
                      t.Union([
                        t.Object({
                          branchType: t.Literal('CONDITION'),
                          branchName: t.String(),
                          description: t.Optional(t.String()),
                        }),
                        t.Object({
                          branchType: t.Literal('FALLBACK'),
                          branchName: t.String(),
                          description: t.Optional(t.String()),
                        }),
                      ]),
                    ),
                    matchMode: t.Optional(
                      t.UnionEnum(['BEST_MATCH', 'ALL_MATCHES'], { default: undefined }),
                    ),
                    minConfidence: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    model: t.Optional(t.String()),
                  }),
                }),
              ]),
            ]),
          }),
        },
        { description: 'Add Action' },
      ),
      t.Object(
        {
          type: t.Literal('UPDATE_TRIGGER'),
          request: t.Union([
            t.Object({
              name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
              valid: t.Boolean(),
              displayName: t.String(),
              nextAction: t.Optional(t.Unknown()),
              type: t.Literal('EMPTY'),
              settings: t.Unknown(),
            }),
            t.Intersect([
              t.Object({
                name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: t.Boolean(),
                displayName: t.String(),
                nextAction: t.Optional(t.Unknown()),
                type: t.Literal('PIECE_TRIGGER'),
              }),
              t.Object({
                settings: t.Object({
                  propertySettings: t.Record(
                    t.String(),
                    t.Object({
                      type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                      schema: t.Optional(t.Unknown()),
                    }),
                  ),
                  customLogoUrl: t.Optional(t.String()),
                  pieceName: t.String(),
                  pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                  triggerName: t.Optional(t.String()),
                  input: t.Record(t.String(), t.Unknown()),
                }),
              }),
            ]),
          ]),
        },
        { description: 'Update Trigger' },
      ),
      t.Object(
        {
          type: t.Literal('CHANGE_FOLDER'),
          request: t.Object({ folderId: t.Optional(t.Union([t.String(), t.Null()])) }),
        },
        { description: 'Change Folder' },
      ),
      t.Object(
        { type: t.Literal('DUPLICATE_ACTION'), request: t.Object({ stepName: t.String() }) },
        { description: 'Duplicate Action' },
      ),
      t.Object(
        {
          type: t.Literal('DELETE_BRANCH'),
          request: t.Object({ branchIndex: t.Number(), stepName: t.String() }),
        },
        { description: 'Delete Branch' },
      ),
      t.Object(
        {
          type: t.Literal('ADD_BRANCH'),
          request: t.Object({
            branchIndex: t.Number(),
            stepName: t.String(),
            conditions: t.Optional(
              t.Array(
                t.Array(
                  t.Union([
                    t.Object({
                      firstValue: t.String(),
                      secondValue: t.String(),
                      caseSensitive: t.Optional(t.Boolean()),
                      operator: t.Optional(
                        t.Union([
                          t.Literal('TEXT_CONTAINS'),
                          t.Literal('TEXT_DOES_NOT_CONTAIN'),
                          t.Literal('TEXT_EXACTLY_MATCHES'),
                          t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                          t.Literal('TEXT_START_WITH'),
                          t.Literal('TEXT_DOES_NOT_START_WITH'),
                          t.Literal('TEXT_ENDS_WITH'),
                          t.Literal('TEXT_DOES_NOT_END_WITH'),
                          t.Literal('LIST_CONTAINS'),
                          t.Literal('LIST_DOES_NOT_CONTAIN'),
                        ]),
                      ),
                    }),
                    t.Object({
                      firstValue: t.String(),
                      secondValue: t.String(),
                      operator: t.Optional(
                        t.Union([
                          t.Literal('NUMBER_IS_GREATER_THAN'),
                          t.Literal('NUMBER_IS_LESS_THAN'),
                          t.Literal('NUMBER_IS_EQUAL_TO'),
                        ]),
                      ),
                    }),
                    t.Object({
                      firstValue: t.String(),
                      secondValue: t.String(),
                      operator: t.Optional(
                        t.Union([
                          t.Literal('DATE_IS_BEFORE'),
                          t.Literal('DATE_IS_EQUAL'),
                          t.Literal('DATE_IS_AFTER'),
                        ]),
                      ),
                    }),
                    t.Object({
                      firstValue: t.String(),
                      operator: t.Optional(
                        t.Union([
                          t.Literal('EXISTS'),
                          t.Literal('DOES_NOT_EXIST'),
                          t.Literal('BOOLEAN_IS_TRUE'),
                          t.Literal('BOOLEAN_IS_FALSE'),
                          t.Literal('LIST_IS_EMPTY'),
                          t.Literal('LIST_IS_NOT_EMPTY'),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            ),
            description: t.Optional(t.String()),
            branchName: t.String(),
          }),
        },
        { description: 'Add Branch' },
      ),
      t.Object(
        {
          type: t.Literal('DUPLICATE_BRANCH'),
          request: t.Object({ branchIndex: t.Number(), stepName: t.String() }),
        },
        { description: 'Duplicate Branch' },
      ),
      t.Object(
        {
          type: t.Literal('SET_SKIP_ACTION'),
          request: t.Object({ names: t.Array(t.String()), skip: t.Boolean() }),
        },
        { description: 'Skip Action' },
      ),
      t.Object(
        {
          type: t.Literal('UPDATE_METADATA'),
          request: t.Object({
            metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
          }),
        },
        { description: 'Update Metadata' },
      ),
      t.Object({
        type: t.Literal('MOVE_BRANCH'),
        request: t.Object({
          sourceBranchIndex: t.Number(),
          targetBranchIndex: t.Number(),
          stepName: t.String(),
        }),
      }),
      t.Object({
        type: t.Literal('SAVE_SAMPLE_DATA'),
        request: t.Object({
          stepName: t.String(),
          payload: t.Unknown(),
          type: t.UnionEnum(['INPUT', 'OUTPUT'], { default: undefined }),
        }),
      }),
      t.Object(
        {
          type: t.Literal('UPDATE_MINUTES_SAVED'),
          request: t.Object({ timeSavedPerRun: t.Optional(t.Union([t.Number(), t.Null()])) }),
        },
        { description: 'Update Minutes Saved' },
      ),
      t.Object(
        { type: t.Literal('UPDATE_OWNER'), request: t.Object({ ownerId: t.String() }) },
        { description: 'Update Owner' },
      ),
      t.Object(
        {
          type: t.Literal('UPDATE_NOTE'),
          request: t.Object({
            id: t.String(),
            content: t.String(),
            ownerId: t.Optional(t.Union([t.String(), t.Null()])),
            color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
              default: undefined,
            }),
            position: t.Object({ x: t.Number(), y: t.Number() }),
            size: t.Object({ width: t.Number(), height: t.Number() }),
          }),
        },
        { description: 'Update Note' },
      ),
      t.Object(
        { type: t.Literal('DELETE_NOTE'), request: t.Object({ id: t.String() }) },
        { description: 'Delete Note' },
      ),
      t.Object(
        {
          type: t.Literal('ADD_NOTE'),
          request: t.Object({
            id: t.String(),
            content: t.String(),
            color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
              default: undefined,
            }),
            position: t.Object({ x: t.Number(), y: t.Number() }),
            size: t.Object({ width: t.Number(), height: t.Number() }),
          }),
        },
        { description: 'Add Note' },
      ),
      t.Object(
        {
          type: t.Literal('UPDATE_SAMPLE_DATA_INFO'),
          request: t.Object({
            stepName: t.String(),
            sampleDataSettings: t.Optional(
              t.Union([
                t.Object({
                  sampleDataFileId: t.Optional(t.String()),
                  sampleDataInputFileId: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
          }),
        },
        { description: 'Update Sample Data Info' },
      ),
    ]),
    reason: t.Optional(t.String()),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.deleted'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    flowVersion: t.Object({
      id: t.String(),
      displayName: t.String(),
      flowId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowPublishedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.published'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    flowVersion: t.Object({
      id: t.String(),
      displayName: t.String(),
      flowId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowActivatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.activated'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    flowVersion: t.Object({
      id: t.String(),
      displayName: t.String(),
      flowId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowDeactivatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.deactivated'),
  data: t.Object({
    flow: t.Object({
      id: t.String(),
      externalId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    flowVersion: t.Object({
      id: t.String(),
      displayName: t.String(),
      flowId: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(
      t.Object({
        displayName: t.String(),
        externalId: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const ConnectionUpsertedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('connection.upserted'),
  data: t.Object({
    connection: t.Object({
      displayName: t.String(),
      externalId: t.String(),
      pieceName: t.String(),
      status: t.String(),
      type: t.String(),
      id: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const ConnectionDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('connection.deleted'),
  data: t.Object({
    connection: t.Object({
      displayName: t.String(),
      externalId: t.String(),
      pieceName: t.String(),
      status: t.String(),
      type: t.String(),
      id: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FolderCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('folder.created'),
  data: t.Object({
    folder: t.Object({
      id: t.String(),
      displayName: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FolderUpdatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('folder.updated'),
  data: t.Object({
    folder: t.Object({
      id: t.String(),
      displayName: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FolderDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('folder.deleted'),
  data: t.Object({
    folder: t.Object({
      id: t.String(),
      displayName: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FlowRunStartedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.run.started'),
  data: t.Object({
    flowRun: t.Object({
      id: t.String(),
      startTime: t.Optional(t.Union([t.String(), t.Null()])),
      finishTime: t.Optional(t.Union([t.String(), t.Null()])),
      duration: t.Optional(t.Number()),
      triggeredBy: t.Optional(t.String()),
      environment: t.String(),
      flowId: t.String(),
      flowVersionId: t.String(),
      stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
      flowDisplayName: t.Optional(t.String()),
      status: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FlowRunFinishedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.run.finished'),
  data: t.Object({
    flowRun: t.Object({
      id: t.String(),
      startTime: t.Optional(t.Union([t.String(), t.Null()])),
      finishTime: t.Optional(t.Union([t.String(), t.Null()])),
      duration: t.Optional(t.Number()),
      triggeredBy: t.Optional(t.String()),
      environment: t.String(),
      flowId: t.String(),
      flowVersionId: t.String(),
      stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
      flowDisplayName: t.Optional(t.String()),
      status: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FlowRunRetriedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.run.retried'),
  data: t.Object({
    flowRun: t.Object({
      id: t.String(),
      startTime: t.Optional(t.Union([t.String(), t.Null()])),
      finishTime: t.Optional(t.Union([t.String(), t.Null()])),
      duration: t.Optional(t.Number()),
      triggeredBy: t.Optional(t.String()),
      environment: t.String(),
      flowId: t.String(),
      flowVersionId: t.String(),
      stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
      flowDisplayName: t.Optional(t.String()),
      status: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const AgentActionExecutedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.action.executed'),
  data: t.Object({
    source: t.UnionEnum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER'], { default: undefined }),
    conversation: t.Optional(
      t.Object({
        id: t.String(),
        source: t.UnionEnum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER'], {
          default: undefined,
        }),
      }),
    ),
    agent: t.Optional(t.Object({ id: t.String(), displayName: t.Optional(t.String()) })),
    flow: t.Optional(t.Object({ id: t.String(), runId: t.String() })),
    action: t.Union([
      t.Object({
        kind: t.Literal('PIECE'),
        pieceName: t.String(),
        pieceDisplayName: t.String(),
        actionName: t.String(),
        displayName: t.String(),
      }),
      t.Object({ kind: t.Literal('FLOW'), flowId: t.String(), displayName: t.String() }),
    ]),
    outcome: t.Optional(t.UnionEnum(['SUCCEEDED', 'FAILED'], { default: undefined })),
    connection: t.Optional(t.Object({ externalId: t.String(), label: t.Optional(t.String()) })),
  }),
})

export const UserSignedUpInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.signed.up'),
  data: t.Object({
    source: t.Optional(t.Union([t.Literal('credentials'), t.Literal('sso'), t.Literal('managed')])),
    method: t.Optional(t.UnionEnum(['EMAIL', 'GOOGLE', 'SAML', 'JWT'], { default: undefined })),
    user: t.Optional(
      t.Object({ email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() }),
    ),
  }),
})

export const UserSignedInInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.signed.in'),
  data: t.Object({
    user: t.Optional(
      t.Object({ email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() }),
    ),
    method: t.Optional(t.UnionEnum(['EMAIL', 'GOOGLE', 'SAML', 'JWT'], { default: undefined })),
  }),
})

export const UserPasswordResetInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.password.reset'),
  data: t.Object({
    user: t.Optional(
      t.Object({ email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() }),
    ),
  }),
})

export const UserInvitationSentInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.invitation.sent'),
  data: t.Object({
    invitation: t.Object({
      id: t.String(),
      email: t.String(),
      type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
      platformRole: t.Optional(
        t.Union([t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }), t.Null()]),
      ),
      projectId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    projectRole: t.Optional(t.Union([t.Object({ id: t.String(), name: t.String() }), t.Null()])),
  }),
})

export const UserInvitationAcceptedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.invitation.accepted'),
  data: t.Object({
    invitation: t.Object({
      id: t.String(),
      email: t.String(),
      type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
      platformRole: t.Optional(
        t.Union([t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }), t.Null()]),
      ),
      projectId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    projectRole: t.Optional(t.Union([t.Object({ id: t.String(), name: t.String() }), t.Null()])),
  }),
})

export const UserInvitationDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.invitation.deleted'),
  data: t.Object({
    invitation: t.Object({
      id: t.String(),
      email: t.String(),
      type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
      platformRole: t.Optional(
        t.Union([t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }), t.Null()]),
      ),
      projectId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    projectRole: t.Optional(t.Union([t.Object({ id: t.String(), name: t.String() }), t.Null()])),
  }),
})

export const UserEmailVerifiedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('user.email.verified'),
  data: t.Object({
    user: t.Optional(
      t.Object({ email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() }),
    ),
  }),
})

export const SigningKeyCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('signing.key.created'),
  data: t.Object({
    signingKey: t.Object({
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      displayName: t.String(),
    }),
  }),
})

export const ProjectRoleCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Union([
    t.Literal('project.role.created'),
    t.Literal('project.role.updated'),
    t.Literal('project.role.deleted'),
  ]),
  data: t.Object({
    projectRole: t.Object({
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      name: t.String(),
      permissions: t.Array(t.String()),
      platformId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
})

export const ProjectReleaseCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('project.release.created'),
  data: t.Object({
    release: t.Object({
      name: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      type: t.String(),
      projectId: t.String(),
      importedByUser: t.Optional(
        t.Object({
          id: t.String(),
          email: t.String(),
          firstName: t.String(),
          status: t.String(),
          externalId: t.Optional(t.Union([t.String(), t.Null()])),
          platformId: t.Optional(t.Union([t.String(), t.Null()])),
          platformRole: t.String(),
          lastName: t.String(),
          created: t.String(),
          updated: t.String(),
          lastActiveDate: t.Optional(t.Union([t.String(), t.Null()])),
          imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    }),
  }),
})

export const TemplateInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  name: t.String(),
  type: t.UnionEnum(['OFFICIAL', 'SHARED', 'CUSTOM'], { default: undefined }),
  summary: t.String(),
  description: t.String(),
  tags: t.Array(
    t.Object({
      title: t.String(),
      color: t.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
      icon: t.Optional(t.String()),
    }),
  ),
  blogUrl: t.Optional(t.Union([t.String(), t.Null()])),
  metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  author: t.String(),
  categories: t.Array(t.String()),
  pieces: t.Array(t.String()),
  platformId: t.Optional(t.Union([t.String(), t.Null()])),
  flows: t.Optional(
    t.Array(
      t.Object({
        displayName: t.String(),
        trigger: t.Union([
          t.Object({
            name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
            valid: t.Boolean(),
            displayName: t.String(),
            nextAction: t.Optional(t.Unknown()),
            lastUpdatedDate: t.String(),
            type: t.Literal('PIECE_TRIGGER'),
            settings: t.Object({
              sampleData: t.Optional(
                t.Object({
                  sampleDataFileId: t.Optional(t.String()),
                  sampleDataInputFileId: t.Optional(t.String()),
                  lastTestDate: t.Optional(t.String()),
                }),
              ),
              propertySettings: t.Record(
                t.String(),
                t.Object({
                  type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                  schema: t.Optional(t.Unknown()),
                }),
              ),
              customLogoUrl: t.Optional(t.String()),
              pieceName: t.String(),
              pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
              triggerName: t.Optional(t.String()),
              input: t.Record(t.String(), t.Unknown()),
            }),
          }),
          t.Object({
            name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
            valid: t.Boolean(),
            displayName: t.String(),
            nextAction: t.Optional(t.Unknown()),
            lastUpdatedDate: t.String(),
            type: t.Literal('EMPTY'),
            settings: t.Unknown(),
          }),
        ]),
        valid: t.Boolean(),
        schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
        description: t.Optional(t.String()),
        notes: t.Optional(
          t.Array(
            t.Object({
              id: t.String(),
              content: t.String(),
              ownerId: t.Optional(t.Union([t.String(), t.Null()])),
              color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
                default: undefined,
              }),
              position: t.Object({ x: t.Number(), y: t.Number() }),
              size: t.Object({ width: t.Number(), height: t.Number() }),
              createdAt: t.String(),
              updatedAt: t.String(),
            }),
          ),
        ),
      }),
    ),
  ),
  tables: t.Optional(
    t.Array(
      t.Object({
        name: t.String(),
        externalId: t.String(),
        fields: t.Array(
          t.Object({
            name: t.String(),
            type: t.String(),
            data: t.Optional(
              t.Union([t.Object({ options: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
            ),
            externalId: t.String(),
          }),
        ),
        status: t.Optional(t.Union([t.String(), t.Null()])),
        trigger: t.Optional(t.Union([t.String(), t.Null()])),
        data: t.Optional(
          t.Union([
            t.Object({
              type: t.Literal('CSV'),
              rows: t.Array(t.Array(t.Object({ fieldId: t.String(), value: t.String() }))),
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  status: t.UnionEnum(['PUBLISHED', 'ARCHIVED'], { default: undefined }),
})

export const FolderInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  projectId: t.String(),
  displayName: t.String(),
  displayOrder: t.Number(),
})

export const UserInputSchema = t.Object({
  id: t.String(),
  email: t.String(),
  firstName: t.String(),
  status: t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined }),
  externalId: t.Optional(t.Union([t.String(), t.Null()])),
  platformId: t.Optional(t.Union([t.String(), t.Null()])),
  platformRole: t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
  lastName: t.String(),
  created: t.String(),
  updated: t.String(),
  lastActiveDate: t.Optional(t.Union([t.String(), t.Null()])),
  imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
})

export const UserInvitationInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  email: t.String(),
  status: t.UnionEnum(['PENDING', 'ACCEPTED'], { default: undefined }),
  type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
  platformId: t.String(),
  platformRole: t.Optional(
    t.Union([t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }), t.Null()]),
  ),
  projectId: t.Optional(t.Union([t.String(), t.Null()])),
  projectRoleId: t.Optional(t.Union([t.String(), t.Null()])),
  projectRole: t.Optional(
    t.Union([
      t.Object({
        id: t.String(),
        created: t.String(),
        updated: t.String(),
        name: t.String(),
        permissions: t.Array(t.String()),
        platformId: t.Optional(t.Union([t.String(), t.Null()])),
        type: t.String(),
        userCount: t.Optional(t.Number()),
      }),
      t.Null(),
    ]),
  ),
})

export const ProjectMemberInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  userId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  projectId: t.String(),
  projectRoleId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
})

export const ProjectInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  ownerId: t.String(),
  displayName: t.String(),
  platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  maxConcurrentJobs: t.Optional(t.Union([t.Number(), t.Null()])),
  type: t.UnionEnum(['TEAM', 'PERSONAL'], { default: undefined }),
  icon: t.Object({
    color: t.UnionEnum(
      [
        'RED',
        'BLUE',
        'YELLOW',
        'PURPLE',
        'GREEN',
        'PINK',
        'VIOLET',
        'ORANGE',
        'DARK_GREEN',
        'CYAN',
        'LAVENDER',
        'DEEP_ORANGE',
      ],
      { default: undefined },
    ),
  }),
  externalId: t.Optional(t.Union([t.String(), t.Null()])),
  releasesEnabled: t.Boolean(),
  metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  poolId: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
  plan: t.Object({
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    projectId: t.String(),
    locked: t.Optional(t.Boolean({ default: false })),
    name: t.String(),
    piecesFilterType: t.UnionEnum(['NONE', 'ALLOWED'], { default: undefined }),
    pieces: t.Array(t.String()),
  }),
  analytics: t.Object({
    totalUsers: t.Number(),
    activeUsers: t.Number(),
    totalFlows: t.Number(),
    activeFlows: t.Number(),
  }),
})

export const FlowInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  projectId: t.String(),
  externalId: t.String(),
  ownerId: t.Optional(t.Union([t.String(), t.Null()])),
  folderId: t.Optional(t.Union([t.String(), t.Null()])),
  status: t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }),
  publishedVersionId: t.Optional(t.Union([t.String(), t.Null()])),
  metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  operationStatus: t.UnionEnum(['NONE', 'DELETING', 'ENABLING', 'DISABLING'], {
    default: undefined,
  }),
  timeSavedPerRun: t.Optional(t.Union([t.Number(), t.Null()])),
  templateId: t.Optional(t.Union([t.String(), t.Null()])),
})

export const FlowRunInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  projectId: t.String(),
  flowId: t.String(),
  parentRunId: t.Optional(t.String()),
  failParentOnFailure: t.Boolean(),
  triggeredBy: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  flowVersionId: t.String(),
  flowVersion: t.Optional(t.Object({ displayName: t.Optional(t.String()) })),
  logsFileId: t.Optional(t.Union([t.String(), t.Null()])),
  status: t.UnionEnum(
    [
      'FAILED',
      'QUOTA_EXCEEDED',
      'INTERNAL_ERROR',
      'PAUSED',
      'QUEUED',
      'RUNNING',
      'SUCCEEDED',
      'MEMORY_LIMIT_EXCEEDED',
      'TIMEOUT',
      'CANCELED',
      'LOG_SIZE_EXCEEDED',
    ],
    { default: undefined },
  ),
  startTime: t.Optional(t.Union([t.String(), t.Null()])),
  finishTime: t.Optional(t.Union([t.String(), t.Null()])),
  environment: t.UnionEnum(['PRODUCTION', 'TESTING'], { default: undefined }),
  steps: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  failedStep: t.Optional(t.Object({ name: t.String(), displayName: t.String() })),
  stepNameToTest: t.Optional(t.String()),
  archivedAt: t.Optional(t.Union([t.String(), t.Null()])),
  stepsCount: t.Optional(t.Number()),
})

export const AppConnectionInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  externalId: t.String(),
  displayName: t.String(),
  type: t.UnionEnum(
    [
      'OAUTH2',
      'PLATFORM_OAUTH2',
      'CLOUD_OAUTH2',
      'SECRET_TEXT',
      'BASIC_AUTH',
      'CUSTOM_AUTH',
      'NO_AUTH',
    ],
    { default: undefined },
  ),
  pieceName: t.String(),
  projectIds: t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
  platformId: t.Optional(t.Union([t.String(), t.Null()])),
  scope: t.UnionEnum(['PROJECT', 'PLATFORM'], { default: undefined }),
  status: t.UnionEnum(['ACTIVE', 'MISSING', 'ERROR'], { default: undefined }),
  ownerId: t.Optional(t.Union([t.String(), t.Null()])),
  owner: t.Optional(t.Union([UserInputSchema, t.Null()])),
  metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  flowIds: t.Optional(t.Union([t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' })), t.Null()])),
  pieceVersion: t.String(),
  preSelectForNewProjects: t.Boolean(),
  usingSecretManager: t.Boolean(),
})

export const PieceInputSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.String(),
  displayName: t.String(),
  logoUrl: t.String(),
  description: t.String(),
  authors: t.Array(t.String()),
  platformId: t.Optional(t.String()),
  directoryPath: t.Optional(t.String()),
  auth: t.Optional(
    t.Union([
      t.Union([
        t.Object({
          displayName: t.String(),
          description: t.Optional(t.String()),
          username: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
          password: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
          type: t.Literal('BASIC_AUTH'),
          required: t.Boolean(),
          defaultValue: t.Optional(t.Unknown()),
        }),
        t.Object({
          displayName: t.String(),
          description: t.Optional(t.String()),
          props: t.Record(
            t.String(),
            t.Union([
              t.Object({
                displayName: t.String(),
                description: t.Optional(t.String()),
                type: t.Literal('SHORT_TEXT'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              }),
              t.Object({
                displayName: t.String(),
                description: t.Optional(t.String()),
                type: t.Literal('LONG_TEXT'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              }),
              t.Object({
                displayName: t.String(),
                description: t.Optional(t.String()),
                type: t.Literal('NUMBER'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              }),
              t.Object({
                displayName: t.String(),
                description: t.Optional(t.String()),
                type: t.Literal('CHECKBOX'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              }),
              t.Object({
                displayName: t.String(),
                description: t.Optional(t.String()),
                options: t.Object({
                  disabled: t.Optional(t.Boolean()),
                  placeholder: t.Optional(t.String()),
                  options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                }),
                type: t.Literal('STATIC_DROPDOWN'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              }),
            ]),
          ),
          type: t.Literal('CUSTOM_AUTH'),
          required: t.Boolean(),
          defaultValue: t.Optional(t.Unknown()),
        }),
        t.Object({
          displayName: t.String(),
          description: t.Optional(t.String()),
          props: t.Optional(
            t.Record(
              t.String(),
              t.Union([
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('SHORT_TEXT'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('SECRET_TEXT'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  options: t.Object({
                    disabled: t.Optional(t.Boolean()),
                    placeholder: t.Optional(t.String()),
                    options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                  }),
                  type: t.Literal('STATIC_DROPDOWN'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
              ]),
            ),
          ),
          authUrl: t.String(),
          tokenUrl: t.String(),
          scope: t.Array(t.String()),
          prompt: t.Optional(
            t.Union([
              t.Literal('none'),
              t.Literal('consent'),
              t.Literal('login'),
              t.Literal('omit'),
            ]),
          ),
          pkce: t.Optional(t.Boolean()),
          pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
          authorizationMethod: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
          grantType: t.Optional(
            t.Union([
              t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
              t.Literal('both_client_credentials_and_authorization_code'),
            ]),
          ),
          extra: t.Optional(t.Record(t.String(), t.String())),
          type: t.Literal('OAUTH2'),
          required: t.Boolean(),
          defaultValue: t.Optional(t.Unknown()),
        }),
        t.Object({
          displayName: t.String(),
          description: t.Optional(t.String()),
          type: t.Literal('SECRET_TEXT'),
          required: t.Boolean(),
          defaultValue: t.Optional(t.Unknown()),
        }),
      ]),
      t.Array(
        t.Union([
          t.Object({
            displayName: t.String(),
            description: t.Optional(t.String()),
            username: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
            password: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
            type: t.Literal('BASIC_AUTH'),
            required: t.Boolean(),
            defaultValue: t.Optional(t.Unknown()),
          }),
          t.Object({
            displayName: t.String(),
            description: t.Optional(t.String()),
            props: t.Record(
              t.String(),
              t.Union([
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('SHORT_TEXT'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('LONG_TEXT'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('NUMBER'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  type: t.Literal('CHECKBOX'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
                t.Object({
                  displayName: t.String(),
                  description: t.Optional(t.String()),
                  options: t.Object({
                    disabled: t.Optional(t.Boolean()),
                    placeholder: t.Optional(t.String()),
                    options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                  }),
                  type: t.Literal('STATIC_DROPDOWN'),
                  required: t.Boolean(),
                  defaultValue: t.Optional(t.Unknown()),
                }),
              ]),
            ),
            type: t.Literal('CUSTOM_AUTH'),
            required: t.Boolean(),
            defaultValue: t.Optional(t.Unknown()),
          }),
          t.Object({
            displayName: t.String(),
            description: t.Optional(t.String()),
            props: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SECRET_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                ]),
              ),
            ),
            authUrl: t.String(),
            tokenUrl: t.String(),
            scope: t.Array(t.String()),
            prompt: t.Optional(
              t.Union([
                t.Literal('none'),
                t.Literal('consent'),
                t.Literal('login'),
                t.Literal('omit'),
              ]),
            ),
            pkce: t.Optional(t.Boolean()),
            pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
            authorizationMethod: t.Optional(
              t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
            ),
            grantType: t.Optional(
              t.Union([
                t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
                t.Literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: t.Optional(t.Record(t.String(), t.String())),
            type: t.Literal('OAUTH2'),
            required: t.Boolean(),
            defaultValue: t.Optional(t.Unknown()),
          }),
          t.Object({
            displayName: t.String(),
            description: t.Optional(t.String()),
            type: t.Literal('SECRET_TEXT'),
            required: t.Boolean(),
            defaultValue: t.Optional(t.Unknown()),
          }),
        ]),
      ),
    ]),
  ),
  version: t.String(),
  categories: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'ARTIFICIAL_INTELLIGENCE',
          'COMMUNICATION',
          'COMMERCE',
          'CORE',
          'UNIVERSAL_AI',
          'FLOW_CONTROL',
          'BUSINESS_INTELLIGENCE',
          'ACCOUNTING',
          'PRODUCTIVITY',
          'CONTENT_AND_FILES',
          'DEVELOPER_TOOLS',
          'CUSTOMER_SUPPORT',
          'FORMS_AND_SURVEYS',
          'HUMAN_RESOURCES',
          'PAYMENT_PROCESSING',
          'MARKETING',
          'SALES_AND_CRM',
        ],
        { default: undefined },
      ),
    ),
  ),
  minimumSupportedRelease: t.Optional(t.String()),
  maximumSupportedRelease: t.Optional(t.String()),
  i18n: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
  actions: t.Record(
    t.String(),
    t.Object({
      name: t.String(),
      displayName: t.String(),
      description: t.String(),
      props: t.Record(
        t.String(),
        t.Union([
          t.Union([
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('SHORT_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('LONG_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('MARKDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('CHECKBOX'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              options: t.Object({
                disabled: t.Optional(t.Boolean()),
                placeholder: t.Optional(t.String()),
                options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
              }),
              type: t.Literal('STATIC_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              options: t.Object({
                disabled: t.Optional(t.Boolean()),
                placeholder: t.Optional(t.String()),
                options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
              }),
              type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
              refreshers: t.Array(t.String()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('MULTI_SELECT_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
              refreshers: t.Array(t.String()),
            }),
            t.Object({
              refreshers: t.Array(t.String()),
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DYNAMIC'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('NUMBER'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              properties: t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('FILE'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DATE_TIME'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                ]),
              ),
              type: t.Literal('ARRAY'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('OBJECT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('JSON'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DATE_TIME'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('FILE'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('COLOR'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
          ]),
          t.Union([
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              username: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
              password: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
              type: t.Literal('BASIC_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                ]),
              ),
              type: t.Literal('CUSTOM_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Optional(
                t.Record(
                  t.String(),
                  t.Union([
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('SHORT_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('SECRET_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      options: t.Object({
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                      }),
                      type: t.Literal('STATIC_DROPDOWN'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                  ]),
                ),
              ),
              authUrl: t.String(),
              tokenUrl: t.String(),
              scope: t.Array(t.String()),
              prompt: t.Optional(
                t.Union([
                  t.Literal('none'),
                  t.Literal('consent'),
                  t.Literal('login'),
                  t.Literal('omit'),
                ]),
              ),
              pkce: t.Optional(t.Boolean()),
              pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
              authorizationMethod: t.Optional(
                t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
              ),
              grantType: t.Optional(
                t.Union([
                  t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
                  t.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: t.Optional(t.Record(t.String(), t.String())),
              type: t.Literal('OAUTH2'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('SECRET_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
          ]),
        ]),
      ),
      requireAuth: t.Boolean(),
      errorHandlingOptions: t.Optional(
        t.Object({
          retryOnFailure: t.Object({
            defaultValue: t.Optional(t.Boolean()),
            hide: t.Optional(t.Boolean()),
          }),
          continueOnFailure: t.Object({
            defaultValue: t.Optional(t.Boolean()),
            hide: t.Optional(t.Boolean()),
          }),
        }),
      ),
    }),
  ),
  triggers: t.Record(
    t.String(),
    t.Object({
      name: t.String(),
      displayName: t.String(),
      description: t.String(),
      props: t.Record(
        t.String(),
        t.Union([
          t.Union([
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('SHORT_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('LONG_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('MARKDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('CHECKBOX'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              options: t.Object({
                disabled: t.Optional(t.Boolean()),
                placeholder: t.Optional(t.String()),
                options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
              }),
              type: t.Literal('STATIC_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              options: t.Object({
                disabled: t.Optional(t.Boolean()),
                placeholder: t.Optional(t.String()),
                options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
              }),
              type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
              refreshers: t.Array(t.String()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('MULTI_SELECT_DROPDOWN'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
              refreshers: t.Array(t.String()),
            }),
            t.Object({
              refreshers: t.Array(t.String()),
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DYNAMIC'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('NUMBER'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              properties: t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('FILE'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DATE_TIME'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                ]),
              ),
              type: t.Literal('ARRAY'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('OBJECT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('JSON'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('DATE_TIME'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('FILE'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('COLOR'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
          ]),
          t.Union([
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              username: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
              password: t.Object({ displayName: t.String(), description: t.Optional(t.String()) }),
              type: t.Literal('BASIC_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                  t.Object({
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object({
                      disabled: t.Optional(t.Boolean()),
                      placeholder: t.Optional(t.String()),
                      options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                    }),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  }),
                ]),
              ),
              type: t.Literal('CUSTOM_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Optional(
                t.Record(
                  t.String(),
                  t.Union([
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('SHORT_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('SECRET_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                    t.Object({
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      options: t.Object({
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(t.Object({ label: t.String(), value: t.Unknown() })),
                      }),
                      type: t.Literal('STATIC_DROPDOWN'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    }),
                  ]),
                ),
              ),
              authUrl: t.String(),
              tokenUrl: t.String(),
              scope: t.Array(t.String()),
              prompt: t.Optional(
                t.Union([
                  t.Literal('none'),
                  t.Literal('consent'),
                  t.Literal('login'),
                  t.Literal('omit'),
                ]),
              ),
              pkce: t.Optional(t.Boolean()),
              pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
              authorizationMethod: t.Optional(
                t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
              ),
              grantType: t.Optional(
                t.Union([
                  t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
                  t.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: t.Optional(t.Record(t.String(), t.String())),
              type: t.Literal('OAUTH2'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
            t.Object({
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('SECRET_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: t.Optional(
        t.Object({
          retryOnFailure: t.Object({
            defaultValue: t.Optional(t.Boolean()),
            hide: t.Optional(t.Boolean()),
          }),
          continueOnFailure: t.Object({
            defaultValue: t.Optional(t.Boolean()),
            hide: t.Optional(t.Boolean()),
          }),
        }),
      ),
      type: t.UnionEnum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL'], { default: undefined }),
      sampleData: t.Unknown(),
      handshakeConfiguration: t.Optional(t.Unknown()),
      renewConfiguration: t.Optional(
        t.Union([
          t.Object({ strategy: t.Literal('CRON'), cronExpression: t.String() }),
          t.Object({ strategy: t.Literal('NONE') }),
        ]),
      ),
      testStrategy: t.UnionEnum(['SIMULATION', 'TEST_FUNCTION'], { default: undefined }),
    }),
  ),
})

export const GitRepoInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  remoteUrl: t.String(),
  branch: t.String(),
  branchType: t.UnionEnum(['PRODUCTION', 'DEVELOPMENT'], { default: undefined }),
  projectId: t.String(),
  slug: t.String(),
})

export const ProjectReleaseInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  projectId: t.String(),
  name: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  importedBy: t.Optional(t.Union([t.String(), t.Null()])),
  fileId: t.String(),
  type: t.UnionEnum(['GIT', 'PROJECT', 'ROLLBACK'], { default: undefined }),
  importedByUser: t.Optional(UserInputSchema),
})

export const EmbeddingInputSchema = t.Object({
  allowedEmbedOrigins: t.Array(t.String({ format: 'uri', maxLength: 300 }), {
    minItems: 1,
    maxItems: 50,
  }),
})

export const FlowCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.created'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowUpdatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.updated'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        flowVersion: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            flowId: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        request: t.Union([
          t.Object(
            {
              type: t.Literal('MOVE_ACTION'),
              request: t.Object(
                {
                  name: t.String(),
                  newParentStep: t.String(),
                  stepLocationRelativeToNewParent: t.Optional(
                    t.UnionEnum(
                      [
                        'AFTER',
                        'INSIDE_LOOP',
                        'INSIDE_BATCH',
                        'INSIDE_BRANCH',
                        'INSIDE_ON_SUCCESS_BRANCH',
                        'INSIDE_ON_FAILURE_BRANCH',
                      ],
                      { default: undefined },
                    ),
                  ),
                  branchIndex: t.Optional(t.Number()),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Move Action' },
          ),
          t.Object(
            {
              type: t.Literal('CHANGE_STATUS'),
              request: t.Object(
                { status: t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Change Status' },
          ),
          t.Object(
            {
              type: t.Literal('LOCK_AND_PUBLISH'),
              request: t.Object(
                {
                  status: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Lock and Publish' },
          ),
          t.Object(
            {
              type: t.Literal('USE_AS_DRAFT'),
              request: t.Object({ versionId: t.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Copy as Draft' },
          ),
          t.Object(
            {
              type: t.Literal('LOCK_FLOW'),
              request: t.Object({}, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Lock Flow' },
          ),
          t.Object(
            {
              type: t.Literal('IMPORT_FLOW'),
              request: t.Object(
                {
                  displayName: t.String(),
                  trigger: t.Union([
                    t.Object(
                      {
                        name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                        valid: t.Boolean(),
                        displayName: t.String(),
                        nextAction: t.Optional(t.Unknown()),
                        lastUpdatedDate: t.String(),
                        type: t.Literal('PIECE_TRIGGER'),
                        settings: t.Object(
                          {
                            sampleData: t.Optional(
                              t.Object(
                                {
                                  sampleDataFileId: t.Optional(t.String()),
                                  sampleDataInputFileId: t.Optional(t.String()),
                                  lastTestDate: t.Optional(t.String()),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            propertySettings: t.Record(
                              t.String(),
                              t.Object(
                                {
                                  type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                                  schema: t.Optional(t.Unknown()),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            customLogoUrl: t.Optional(t.String()),
                            pieceName: t.String(),
                            pieceVersion: t.String({
                              pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                            }),
                            triggerName: t.Optional(t.String()),
                            input: t.Record(t.String(), t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                        valid: t.Boolean(),
                        displayName: t.String(),
                        nextAction: t.Optional(t.Unknown()),
                        lastUpdatedDate: t.String(),
                        type: t.Literal('EMPTY'),
                        settings: t.Unknown(),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
                  notes: t.Optional(
                    t.Union([
                      t.Array(
                        t.Object(
                          {
                            id: t.String(),
                            content: t.String(),
                            ownerId: t.Optional(t.Union([t.String(), t.Null()])),
                            color: t.UnionEnum(
                              ['orange', 'red', 'green', 'blue', 'purple', 'yellow'],
                              { default: undefined },
                            ),
                            position: t.Object(
                              { x: t.Number(), y: t.Number() },
                              { additionalProperties: false },
                            ),
                            size: t.Object(
                              { width: t.Number(), height: t.Number() },
                              { additionalProperties: false },
                            ),
                            createdAt: t.String(),
                            updatedAt: t.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Import Flow' },
          ),
          t.Object(
            {
              type: t.Literal('CHANGE_NAME'),
              request: t.Object({ displayName: t.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Change Name' },
          ),
          t.Object(
            {
              type: t.Literal('DELETE_ACTION'),
              request: t.Object({ names: t.Array(t.String()) }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Delete Action' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_ACTION'),
              request: t.Union([
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('CODE'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          customLogoUrl: t.Optional(t.String()),
                          sourceCode: t.Object(
                            { packageJson: t.String(), code: t.String() },
                            { additionalProperties: false },
                          ),
                          input: t.Record(t.String(), t.Unknown()),
                          errorHandlingOptions: t.Optional(
                            t.Object(
                              {
                                continueOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          useDeno: t.Optional(t.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('LOOP_ON_ITEMS'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        { customLogoUrl: t.Optional(t.String()), items: t.String() },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('PROCESS_IN_BATCHES'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          customLogoUrl: t.Optional(t.String()),
                          items: t.String(),
                          batchSize: t.Number({ default: 10 }),
                          timeoutSeconds: t.Optional(t.Number()),
                          errorHandlingOptions: t.Optional(
                            t.Object(
                              {
                                continueOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('PIECE'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          customLogoUrl: t.Optional(t.String()),
                          propertySettings: t.Record(
                            t.String(),
                            t.Object(
                              {
                                type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                                schema: t.Optional(t.Unknown()),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          pieceName: t.String(),
                          pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                          actionName: t.Optional(t.String()),
                          input: t.Record(t.String(), t.Unknown()),
                          errorHandlingOptions: t.Optional(
                            t.Object(
                              {
                                continueOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: t.Optional(
                                  t.Object(
                                    { value: t.Optional(t.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('ROUTER'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          customLogoUrl: t.Optional(t.String()),
                          branches: t.Array(
                            t.Union([
                              t.Object(
                                {
                                  conditions: t.Array(
                                    t.Array(
                                      t.Union([
                                        t.Object(
                                          {
                                            firstValue: t.String(),
                                            secondValue: t.String(),
                                            caseSensitive: t.Optional(t.Boolean()),
                                            operator: t.Optional(
                                              t.Union([
                                                t.Literal('TEXT_CONTAINS'),
                                                t.Literal('TEXT_DOES_NOT_CONTAIN'),
                                                t.Literal('TEXT_EXACTLY_MATCHES'),
                                                t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                                t.Literal('TEXT_START_WITH'),
                                                t.Literal('TEXT_DOES_NOT_START_WITH'),
                                                t.Literal('TEXT_ENDS_WITH'),
                                                t.Literal('TEXT_DOES_NOT_END_WITH'),
                                                t.Literal('LIST_CONTAINS'),
                                                t.Literal('LIST_DOES_NOT_CONTAIN'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        t.Object(
                                          {
                                            firstValue: t.String(),
                                            secondValue: t.String(),
                                            operator: t.Optional(
                                              t.Union([
                                                t.Literal('NUMBER_IS_GREATER_THAN'),
                                                t.Literal('NUMBER_IS_LESS_THAN'),
                                                t.Literal('NUMBER_IS_EQUAL_TO'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        t.Object(
                                          {
                                            firstValue: t.String(),
                                            secondValue: t.String(),
                                            operator: t.Optional(
                                              t.Union([
                                                t.Literal('DATE_IS_BEFORE'),
                                                t.Literal('DATE_IS_EQUAL'),
                                                t.Literal('DATE_IS_AFTER'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        t.Object(
                                          {
                                            firstValue: t.String(),
                                            operator: t.Optional(
                                              t.Union([
                                                t.Literal('EXISTS'),
                                                t.Literal('DOES_NOT_EXIST'),
                                                t.Literal('BOOLEAN_IS_TRUE'),
                                                t.Literal('BOOLEAN_IS_FALSE'),
                                                t.Literal('LIST_IS_EMPTY'),
                                                t.Literal('LIST_IS_NOT_EMPTY'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ]),
                                    ),
                                  ),
                                  branchType: t.Literal('CONDITION'),
                                  branchName: t.String(),
                                },
                                { additionalProperties: false },
                              ),
                              t.Object(
                                { branchType: t.Literal('FALLBACK'), branchName: t.String() },
                                { additionalProperties: false },
                              ),
                            ]),
                          ),
                          executionType: t.UnionEnum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH'], {
                            default: undefined,
                          }),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      skip: t.Optional(t.Boolean()),
                      type: t.Literal('AI_ROUTER'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          customLogoUrl: t.Optional(t.String()),
                          text: t.String(),
                          question: t.String(),
                          branches: t.Array(
                            t.Union([
                              t.Object(
                                {
                                  branchType: t.Literal('CONDITION'),
                                  branchName: t.String(),
                                  description: t.Optional(t.String()),
                                },
                                { additionalProperties: false },
                              ),
                              t.Object(
                                {
                                  branchType: t.Literal('FALLBACK'),
                                  branchName: t.String(),
                                  description: t.Optional(t.String()),
                                },
                                { additionalProperties: false },
                              ),
                            ]),
                          ),
                          matchMode: t.Optional(
                            t.UnionEnum(['BEST_MATCH', 'ALL_MATCHES'], { default: undefined }),
                          ),
                          minConfidence: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                          model: t.Optional(t.String()),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ]),
            },
            { additionalProperties: false, description: 'Update Action' },
          ),
          t.Object(
            {
              type: t.Literal('ADD_ACTION'),
              request: t.Object(
                {
                  parentStep: t.String(),
                  stepLocationRelativeToParent: t.Optional(
                    t.UnionEnum(
                      [
                        'AFTER',
                        'INSIDE_LOOP',
                        'INSIDE_BATCH',
                        'INSIDE_BRANCH',
                        'INSIDE_ON_SUCCESS_BRANCH',
                        'INSIDE_ON_FAILURE_BRANCH',
                      ],
                      { default: undefined },
                    ),
                  ),
                  branchIndex: t.Optional(t.Number()),
                  action: t.Union([
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('CODE'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            {
                              customLogoUrl: t.Optional(t.String()),
                              sourceCode: t.Object(
                                { packageJson: t.String(), code: t.String() },
                                { additionalProperties: false },
                              ),
                              input: t.Record(t.String(), t.Unknown()),
                              errorHandlingOptions: t.Optional(
                                t.Object(
                                  {
                                    continueOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              useDeno: t.Optional(t.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('LOOP_ON_ITEMS'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            { customLogoUrl: t.Optional(t.String()), items: t.String() },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('PROCESS_IN_BATCHES'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            {
                              customLogoUrl: t.Optional(t.String()),
                              items: t.String(),
                              batchSize: t.Number({ default: 10 }),
                              timeoutSeconds: t.Optional(t.Number()),
                              errorHandlingOptions: t.Optional(
                                t.Object(
                                  {
                                    continueOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('PIECE'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            {
                              customLogoUrl: t.Optional(t.String()),
                              propertySettings: t.Record(
                                t.String(),
                                t.Object(
                                  {
                                    type: t.UnionEnum(['MANUAL', 'DYNAMIC'], {
                                      default: undefined,
                                    }),
                                    schema: t.Optional(t.Unknown()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              pieceName: t.String(),
                              pieceVersion: t.String({
                                pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                              }),
                              actionName: t.Optional(t.String()),
                              input: t.Record(t.String(), t.Unknown()),
                              errorHandlingOptions: t.Optional(
                                t.Object(
                                  {
                                    continueOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: t.Optional(
                                      t.Object(
                                        { value: t.Optional(t.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('ROUTER'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            {
                              customLogoUrl: t.Optional(t.String()),
                              branches: t.Array(
                                t.Union([
                                  t.Object(
                                    {
                                      conditions: t.Array(
                                        t.Array(
                                          t.Union([
                                            t.Object(
                                              {
                                                firstValue: t.String(),
                                                secondValue: t.String(),
                                                caseSensitive: t.Optional(t.Boolean()),
                                                operator: t.Optional(
                                                  t.Union([
                                                    t.Literal('TEXT_CONTAINS'),
                                                    t.Literal('TEXT_DOES_NOT_CONTAIN'),
                                                    t.Literal('TEXT_EXACTLY_MATCHES'),
                                                    t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                                    t.Literal('TEXT_START_WITH'),
                                                    t.Literal('TEXT_DOES_NOT_START_WITH'),
                                                    t.Literal('TEXT_ENDS_WITH'),
                                                    t.Literal('TEXT_DOES_NOT_END_WITH'),
                                                    t.Literal('LIST_CONTAINS'),
                                                    t.Literal('LIST_DOES_NOT_CONTAIN'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            t.Object(
                                              {
                                                firstValue: t.String(),
                                                secondValue: t.String(),
                                                operator: t.Optional(
                                                  t.Union([
                                                    t.Literal('NUMBER_IS_GREATER_THAN'),
                                                    t.Literal('NUMBER_IS_LESS_THAN'),
                                                    t.Literal('NUMBER_IS_EQUAL_TO'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            t.Object(
                                              {
                                                firstValue: t.String(),
                                                secondValue: t.String(),
                                                operator: t.Optional(
                                                  t.Union([
                                                    t.Literal('DATE_IS_BEFORE'),
                                                    t.Literal('DATE_IS_EQUAL'),
                                                    t.Literal('DATE_IS_AFTER'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            t.Object(
                                              {
                                                firstValue: t.String(),
                                                operator: t.Optional(
                                                  t.Union([
                                                    t.Literal('EXISTS'),
                                                    t.Literal('DOES_NOT_EXIST'),
                                                    t.Literal('BOOLEAN_IS_TRUE'),
                                                    t.Literal('BOOLEAN_IS_FALSE'),
                                                    t.Literal('LIST_IS_EMPTY'),
                                                    t.Literal('LIST_IS_NOT_EMPTY'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                          ]),
                                        ),
                                      ),
                                      branchType: t.Literal('CONDITION'),
                                      branchName: t.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  t.Object(
                                    { branchType: t.Literal('FALLBACK'), branchName: t.String() },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              executionType: t.UnionEnum(
                                ['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH'],
                                { default: undefined },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    t.Intersect([
                      t.Object(
                        {
                          name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: t.Boolean(),
                          displayName: t.String(),
                          skip: t.Optional(t.Boolean()),
                          type: t.Literal('AI_ROUTER'),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          settings: t.Object(
                            {
                              customLogoUrl: t.Optional(t.String()),
                              text: t.String(),
                              question: t.String(),
                              branches: t.Array(
                                t.Union([
                                  t.Object(
                                    {
                                      branchType: t.Literal('CONDITION'),
                                      branchName: t.String(),
                                      description: t.Optional(t.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  t.Object(
                                    {
                                      branchType: t.Literal('FALLBACK'),
                                      branchName: t.String(),
                                      description: t.Optional(t.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              matchMode: t.Optional(
                                t.UnionEnum(['BEST_MATCH', 'ALL_MATCHES'], { default: undefined }),
                              ),
                              minConfidence: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                              model: t.Optional(t.String()),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                  ]),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Add Action' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_TRIGGER'),
              request: t.Union([
                t.Object(
                  {
                    name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: t.Boolean(),
                    displayName: t.String(),
                    nextAction: t.Optional(t.Unknown()),
                    type: t.Literal('EMPTY'),
                    settings: t.Unknown(),
                  },
                  { additionalProperties: false },
                ),
                t.Intersect([
                  t.Object(
                    {
                      name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: t.Boolean(),
                      displayName: t.String(),
                      nextAction: t.Optional(t.Unknown()),
                      type: t.Literal('PIECE_TRIGGER'),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      settings: t.Object(
                        {
                          propertySettings: t.Record(
                            t.String(),
                            t.Object(
                              {
                                type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                                schema: t.Optional(t.Unknown()),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          customLogoUrl: t.Optional(t.String()),
                          pieceName: t.String(),
                          pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                          triggerName: t.Optional(t.String()),
                          input: t.Record(t.String(), t.Unknown()),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ]),
            },
            { additionalProperties: false, description: 'Update Trigger' },
          ),
          t.Object(
            {
              type: t.Literal('CHANGE_FOLDER'),
              request: t.Object(
                { folderId: t.Optional(t.Union([t.String(), t.Null()])) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Change Folder' },
          ),
          t.Object(
            {
              type: t.Literal('DUPLICATE_ACTION'),
              request: t.Object({ stepName: t.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Duplicate Action' },
          ),
          t.Object(
            {
              type: t.Literal('DELETE_BRANCH'),
              request: t.Object(
                { branchIndex: t.Number(), stepName: t.String() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Delete Branch' },
          ),
          t.Object(
            {
              type: t.Literal('ADD_BRANCH'),
              request: t.Object(
                {
                  branchIndex: t.Number(),
                  stepName: t.String(),
                  conditions: t.Optional(
                    t.Array(
                      t.Array(
                        t.Union([
                          t.Object(
                            {
                              firstValue: t.String(),
                              secondValue: t.String(),
                              caseSensitive: t.Optional(t.Boolean()),
                              operator: t.Optional(
                                t.Union([
                                  t.Literal('TEXT_CONTAINS'),
                                  t.Literal('TEXT_DOES_NOT_CONTAIN'),
                                  t.Literal('TEXT_EXACTLY_MATCHES'),
                                  t.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                  t.Literal('TEXT_START_WITH'),
                                  t.Literal('TEXT_DOES_NOT_START_WITH'),
                                  t.Literal('TEXT_ENDS_WITH'),
                                  t.Literal('TEXT_DOES_NOT_END_WITH'),
                                  t.Literal('LIST_CONTAINS'),
                                  t.Literal('LIST_DOES_NOT_CONTAIN'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              firstValue: t.String(),
                              secondValue: t.String(),
                              operator: t.Optional(
                                t.Union([
                                  t.Literal('NUMBER_IS_GREATER_THAN'),
                                  t.Literal('NUMBER_IS_LESS_THAN'),
                                  t.Literal('NUMBER_IS_EQUAL_TO'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              firstValue: t.String(),
                              secondValue: t.String(),
                              operator: t.Optional(
                                t.Union([
                                  t.Literal('DATE_IS_BEFORE'),
                                  t.Literal('DATE_IS_EQUAL'),
                                  t.Literal('DATE_IS_AFTER'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              firstValue: t.String(),
                              operator: t.Optional(
                                t.Union([
                                  t.Literal('EXISTS'),
                                  t.Literal('DOES_NOT_EXIST'),
                                  t.Literal('BOOLEAN_IS_TRUE'),
                                  t.Literal('BOOLEAN_IS_FALSE'),
                                  t.Literal('LIST_IS_EMPTY'),
                                  t.Literal('LIST_IS_NOT_EMPTY'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      ),
                    ),
                  ),
                  description: t.Optional(t.String()),
                  branchName: t.String(),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Add Branch' },
          ),
          t.Object(
            {
              type: t.Literal('DUPLICATE_BRANCH'),
              request: t.Object(
                { branchIndex: t.Number(), stepName: t.String() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Duplicate Branch' },
          ),
          t.Object(
            {
              type: t.Literal('SET_SKIP_ACTION'),
              request: t.Object(
                { names: t.Array(t.String()), skip: t.Boolean() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Skip Action' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_METADATA'),
              request: t.Object(
                { metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Metadata' },
          ),
          t.Object(
            {
              type: t.Literal('MOVE_BRANCH'),
              request: t.Object(
                {
                  sourceBranchIndex: t.Number(),
                  targetBranchIndex: t.Number(),
                  stepName: t.String(),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              type: t.Literal('SAVE_SAMPLE_DATA'),
              request: t.Object(
                {
                  stepName: t.String(),
                  payload: t.Unknown(),
                  type: t.UnionEnum(['INPUT', 'OUTPUT'], { default: undefined }),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_MINUTES_SAVED'),
              request: t.Object(
                { timeSavedPerRun: t.Optional(t.Union([t.Number(), t.Null()])) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Minutes Saved' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_OWNER'),
              request: t.Object({ ownerId: t.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Update Owner' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_NOTE'),
              request: t.Object(
                {
                  id: t.String(),
                  content: t.String(),
                  ownerId: t.Optional(t.Union([t.String(), t.Null()])),
                  color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
                    default: undefined,
                  }),
                  position: t.Object(
                    { x: t.Number(), y: t.Number() },
                    { additionalProperties: false },
                  ),
                  size: t.Object(
                    { width: t.Number(), height: t.Number() },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Note' },
          ),
          t.Object(
            {
              type: t.Literal('DELETE_NOTE'),
              request: t.Object({ id: t.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Delete Note' },
          ),
          t.Object(
            {
              type: t.Literal('ADD_NOTE'),
              request: t.Object(
                {
                  id: t.String(),
                  content: t.String(),
                  color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
                    default: undefined,
                  }),
                  position: t.Object(
                    { x: t.Number(), y: t.Number() },
                    { additionalProperties: false },
                  ),
                  size: t.Object(
                    { width: t.Number(), height: t.Number() },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Add Note' },
          ),
          t.Object(
            {
              type: t.Literal('UPDATE_SAMPLE_DATA_INFO'),
              request: t.Object(
                {
                  stepName: t.String(),
                  sampleDataSettings: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          sampleDataFileId: t.Optional(t.String()),
                          sampleDataInputFileId: t.Optional(t.String()),
                        },
                        { additionalProperties: false },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Sample Data Info' },
          ),
        ]),
        reason: t.Optional(t.String()),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.deleted'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        flowVersion: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            flowId: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowPublishedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.published'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        flowVersion: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            flowId: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowActivatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.activated'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        flowVersion: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            flowId: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowDeactivatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.deactivated'),
    data: t.Object(
      {
        flow: t.Object(
          { id: t.String(), externalId: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        flowVersion: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            flowId: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(
          t.Object(
            { displayName: t.String(), externalId: t.Optional(t.Union([t.String(), t.Null()])) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ConnectionUpsertedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('connection.upserted'),
    data: t.Object(
      {
        connection: t.Object(
          {
            displayName: t.String(),
            externalId: t.String(),
            pieceName: t.String(),
            status: t.String(),
            type: t.String(),
            id: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ConnectionDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('connection.deleted'),
    data: t.Object(
      {
        connection: t.Object(
          {
            displayName: t.String(),
            externalId: t.String(),
            pieceName: t.String(),
            status: t.String(),
            type: t.String(),
            id: t.String(),
            created: t.String(),
            updated: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FolderCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('folder.created'),
    data: t.Object(
      {
        folder: t.Object(
          { id: t.String(), displayName: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FolderUpdatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('folder.updated'),
    data: t.Object(
      {
        folder: t.Object(
          { id: t.String(), displayName: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FolderDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('folder.deleted'),
    data: t.Object(
      {
        folder: t.Object(
          { id: t.String(), displayName: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowRunStartedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.run.started'),
    data: t.Object(
      {
        flowRun: t.Object(
          {
            id: t.String(),
            startTime: t.Optional(t.Union([t.String(), t.Null()])),
            finishTime: t.Optional(t.Union([t.String(), t.Null()])),
            duration: t.Optional(t.Number()),
            triggeredBy: t.Optional(t.String()),
            environment: t.String(),
            flowId: t.String(),
            flowVersionId: t.String(),
            stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
            flowDisplayName: t.Optional(t.String()),
            status: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowRunFinishedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.run.finished'),
    data: t.Object(
      {
        flowRun: t.Object(
          {
            id: t.String(),
            startTime: t.Optional(t.Union([t.String(), t.Null()])),
            finishTime: t.Optional(t.Union([t.String(), t.Null()])),
            duration: t.Optional(t.Number()),
            triggeredBy: t.Optional(t.String()),
            environment: t.String(),
            flowId: t.String(),
            flowVersionId: t.String(),
            stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
            flowDisplayName: t.Optional(t.String()),
            status: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowRunRetriedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.run.retried'),
    data: t.Object(
      {
        flowRun: t.Object(
          {
            id: t.String(),
            startTime: t.Optional(t.Union([t.String(), t.Null()])),
            finishTime: t.Optional(t.Union([t.String(), t.Null()])),
            duration: t.Optional(t.Number()),
            triggeredBy: t.Optional(t.String()),
            environment: t.String(),
            flowId: t.String(),
            flowVersionId: t.String(),
            stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
            flowDisplayName: t.Optional(t.String()),
            status: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserSignedUpSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.signed.up'),
    data: t.Object(
      {
        source: t.Optional(
          t.Union([t.Literal('credentials'), t.Literal('sso'), t.Literal('managed')]),
        ),
        method: t.Optional(t.UnionEnum(['EMAIL', 'GOOGLE', 'SAML', 'JWT'], { default: undefined })),
        user: t.Optional(
          t.Object(
            { email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserSignedInSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.signed.in'),
    data: t.Object(
      {
        user: t.Optional(
          t.Object(
            { email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() },
            { additionalProperties: false },
          ),
        ),
        method: t.Optional(t.UnionEnum(['EMAIL', 'GOOGLE', 'SAML', 'JWT'], { default: undefined })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserPasswordResetSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.password.reset'),
    data: t.Object(
      {
        user: t.Optional(
          t.Object(
            { email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserInvitationSentSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.invitation.sent'),
    data: t.Object(
      {
        invitation: t.Object(
          {
            id: t.String(),
            email: t.String(),
            type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
            platformRole: t.Optional(
              t.Union([
                t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
                t.Null(),
              ]),
            ),
            projectId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: t.Optional(
          t.Union([
            t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserInvitationAcceptedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.invitation.accepted'),
    data: t.Object(
      {
        invitation: t.Object(
          {
            id: t.String(),
            email: t.String(),
            type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
            platformRole: t.Optional(
              t.Union([
                t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
                t.Null(),
              ]),
            ),
            projectId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: t.Optional(
          t.Union([
            t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserInvitationDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.invitation.deleted'),
    data: t.Object(
      {
        invitation: t.Object(
          {
            id: t.String(),
            email: t.String(),
            type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
            platformRole: t.Optional(
              t.Union([
                t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
                t.Null(),
              ]),
            ),
            projectId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: t.Optional(
          t.Union([
            t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UserEmailVerifiedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('user.email.verified'),
    data: t.Object(
      {
        user: t.Optional(
          t.Object(
            { email: t.String(), id: t.String(), firstName: t.String(), lastName: t.String() },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const SigningKeyCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('signing.key.created'),
    data: t.Object(
      {
        signingKey: t.Object(
          { id: t.String(), created: t.String(), updated: t.String(), displayName: t.String() },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ProjectRoleCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Union([
      t.Literal('project.role.created'),
      t.Literal('project.role.updated'),
      t.Literal('project.role.deleted'),
    ]),
    data: t.Object(
      {
        projectRole: t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            name: t.String(),
            permissions: t.Array(t.String()),
            platformId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ProjectReleaseCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('project.release.created'),
    data: t.Object(
      {
        release: t.Object(
          {
            name: t.String(),
            description: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.String(),
            projectId: t.String(),
            importedByUser: t.Optional(
              t.Object(
                {
                  id: t.String(),
                  email: t.String(),
                  firstName: t.String(),
                  status: t.String(),
                  externalId: t.Optional(t.Union([t.String(), t.Null()])),
                  platformId: t.Optional(t.Union([t.String(), t.Null()])),
                  platformRole: t.String(),
                  lastName: t.String(),
                  created: t.String(),
                  updated: t.String(),
                  lastActiveDate: t.Optional(t.Union([t.String(), t.Null()])),
                  imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const TemplateSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    name: t.String(),
    type: t.UnionEnum(['OFFICIAL', 'SHARED', 'CUSTOM'], { default: undefined }),
    summary: t.String(),
    description: t.String(),
    tags: t.Array(
      t.Object(
        {
          title: t.String(),
          color: t.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
          icon: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    blogUrl: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    author: t.String(),
    categories: t.Array(t.String()),
    pieces: t.Array(t.String()),
    platformId: t.Optional(t.Union([t.String(), t.Null()])),
    flows: t.Optional(
      t.Array(
        t.Object(
          {
            displayName: t.String(),
            trigger: t.Union([
              t.Object(
                {
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  nextAction: t.Optional(t.Unknown()),
                  lastUpdatedDate: t.String(),
                  type: t.Literal('PIECE_TRIGGER'),
                  settings: t.Object(
                    {
                      sampleData: t.Optional(
                        t.Object(
                          {
                            sampleDataFileId: t.Optional(t.String()),
                            sampleDataInputFileId: t.Optional(t.String()),
                            lastTestDate: t.Optional(t.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      propertySettings: t.Record(
                        t.String(),
                        t.Object(
                          {
                            type: t.UnionEnum(['MANUAL', 'DYNAMIC'], { default: undefined }),
                            schema: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      customLogoUrl: t.Optional(t.String()),
                      pieceName: t.String(),
                      pieceVersion: t.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: t.Optional(t.String()),
                      input: t.Record(t.String(), t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  name: t.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: t.Boolean(),
                  displayName: t.String(),
                  nextAction: t.Optional(t.Unknown()),
                  lastUpdatedDate: t.String(),
                  type: t.Literal('EMPTY'),
                  settings: t.Unknown(),
                },
                { additionalProperties: false },
              ),
            ]),
            valid: t.Boolean(),
            schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
            description: t.Optional(t.String()),
            notes: t.Optional(
              t.Array(
                t.Object(
                  {
                    id: t.String(),
                    content: t.String(),
                    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
                    color: t.UnionEnum(['orange', 'red', 'green', 'blue', 'purple', 'yellow'], {
                      default: undefined,
                    }),
                    position: t.Object(
                      { x: t.Number(), y: t.Number() },
                      { additionalProperties: false },
                    ),
                    size: t.Object(
                      { width: t.Number(), height: t.Number() },
                      { additionalProperties: false },
                    ),
                    createdAt: t.String(),
                    updatedAt: t.String(),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    tables: t.Optional(
      t.Array(
        t.Object(
          {
            name: t.String(),
            externalId: t.String(),
            fields: t.Array(
              t.Object(
                {
                  name: t.String(),
                  type: t.String(),
                  data: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          options: t.Array(
                            t.Object({ value: t.String() }, { additionalProperties: false }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      t.Null(),
                    ]),
                  ),
                  externalId: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            status: t.Optional(t.Union([t.String(), t.Null()])),
            trigger: t.Optional(t.Union([t.String(), t.Null()])),
            data: t.Optional(
              t.Union([
                t.Object(
                  {
                    type: t.Literal('CSV'),
                    rows: t.Array(
                      t.Array(
                        t.Object(
                          { fieldId: t.String(), value: t.String() },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    status: t.UnionEnum(['PUBLISHED', 'ARCHIVED'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const FolderSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    projectId: t.String(),
    displayName: t.String(),
    displayOrder: t.Number(),
  },
  { additionalProperties: false },
)

export const UserInvitationSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    email: t.String(),
    status: t.UnionEnum(['PENDING', 'ACCEPTED'], { default: undefined }),
    type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
    platformId: t.String(),
    platformRole: t.Optional(
      t.Union([t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }), t.Null()]),
    ),
    projectId: t.Optional(t.Union([t.String(), t.Null()])),
    projectRoleId: t.Optional(t.Union([t.String(), t.Null()])),
    projectRole: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            name: t.String(),
            permissions: t.Array(t.String()),
            platformId: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.String(),
            userCount: t.Optional(t.Number()),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ProjectMemberSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    userId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    projectId: t.String(),
    projectRoleId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  },
  { additionalProperties: false },
)

export const ProjectSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    ownerId: t.String(),
    displayName: t.String(),
    platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    maxConcurrentJobs: t.Optional(t.Union([t.Number(), t.Null()])),
    type: t.UnionEnum(['TEAM', 'PERSONAL'], { default: undefined }),
    icon: t.Object(
      {
        color: t.UnionEnum(
          [
            'RED',
            'BLUE',
            'YELLOW',
            'PURPLE',
            'GREEN',
            'PINK',
            'VIOLET',
            'ORANGE',
            'DARK_GREEN',
            'CYAN',
            'LAVENDER',
            'DEEP_ORANGE',
          ],
          { default: undefined },
        ),
      },
      { additionalProperties: false },
    ),
    externalId: t.Optional(t.Union([t.String(), t.Null()])),
    releasesEnabled: t.Boolean(),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    poolId: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
    plan: t.Object(
      {
        id: t.String(),
        created: t.String(),
        updated: t.String(),
        projectId: t.String(),
        locked: t.Boolean({ default: false }),
        name: t.String(),
        piecesFilterType: t.UnionEnum(['NONE', 'ALLOWED'], { default: undefined }),
        pieces: t.Array(t.String()),
      },
      { additionalProperties: false },
    ),
    analytics: t.Object(
      {
        totalUsers: t.Number(),
        activeUsers: t.Number(),
        totalFlows: t.Number(),
        activeFlows: t.Number(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    projectId: t.String(),
    externalId: t.String(),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    folderId: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }),
    publishedVersionId: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    operationStatus: t.UnionEnum(['NONE', 'DELETING', 'ENABLING', 'DISABLING'], {
      default: undefined,
    }),
    timeSavedPerRun: t.Optional(t.Union([t.Number(), t.Null()])),
    templateId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FlowRunSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    projectId: t.String(),
    flowId: t.String(),
    parentRunId: t.Optional(t.String()),
    failParentOnFailure: t.Boolean(),
    triggeredBy: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
    flowVersionId: t.String(),
    flowVersion: t.Optional(
      t.Object({ displayName: t.Optional(t.String()) }, { additionalProperties: false }),
    ),
    logsFileId: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.UnionEnum(
      [
        'FAILED',
        'QUOTA_EXCEEDED',
        'INTERNAL_ERROR',
        'PAUSED',
        'QUEUED',
        'RUNNING',
        'SUCCEEDED',
        'MEMORY_LIMIT_EXCEEDED',
        'TIMEOUT',
        'CANCELED',
        'LOG_SIZE_EXCEEDED',
      ],
      { default: undefined },
    ),
    startTime: t.Optional(t.Union([t.String(), t.Null()])),
    finishTime: t.Optional(t.Union([t.String(), t.Null()])),
    environment: t.UnionEnum(['PRODUCTION', 'TESTING'], { default: undefined }),
    steps: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    failedStep: t.Optional(
      t.Object({ name: t.String(), displayName: t.String() }, { additionalProperties: false }),
    ),
    stepNameToTest: t.Optional(t.String()),
    archivedAt: t.Optional(t.Union([t.String(), t.Null()])),
    stepsCount: t.Optional(t.Number()),
  },
  { additionalProperties: false },
)

export const PieceSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.String(),
    displayName: t.String(),
    logoUrl: t.String(),
    description: t.String(),
    authors: t.Array(t.String()),
    platformId: t.Optional(t.String()),
    directoryPath: t.Optional(t.String()),
    auth: t.Optional(
      t.Union([
        t.Union([
          t.Object(
            {
              displayName: t.String(),
              description: t.Optional(t.String()),
              username: t.Object(
                { displayName: t.String(), description: t.Optional(t.String()) },
                { additionalProperties: false },
              ),
              password: t.Object(
                { displayName: t.String(), description: t.Optional(t.String()) },
                { additionalProperties: false },
              ),
              type: t.Literal('BASIC_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Record(
                t.String(),
                t.Union([
                  t.Object(
                    {
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('SHORT_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('LONG_TEXT'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('NUMBER'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      type: t.Literal('CHECKBOX'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      displayName: t.String(),
                      description: t.Optional(t.String()),
                      options: t.Object(
                        {
                          disabled: t.Optional(t.Boolean()),
                          placeholder: t.Optional(t.String()),
                          options: t.Array(
                            t.Object(
                              { label: t.String(), value: t.Unknown() },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      type: t.Literal('STATIC_DROPDOWN'),
                      required: t.Boolean(),
                      defaultValue: t.Optional(t.Unknown()),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ),
              type: t.Literal('CUSTOM_AUTH'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              displayName: t.String(),
              description: t.Optional(t.String()),
              props: t.Optional(
                t.Record(
                  t.String(),
                  t.Union([
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('SHORT_TEXT'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('SECRET_TEXT'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        options: t.Object(
                          {
                            disabled: t.Optional(t.Boolean()),
                            placeholder: t.Optional(t.String()),
                            options: t.Array(
                              t.Object(
                                { label: t.String(), value: t.Unknown() },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        type: t.Literal('STATIC_DROPDOWN'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
              ),
              authUrl: t.String(),
              tokenUrl: t.String(),
              scope: t.Array(t.String()),
              prompt: t.Optional(
                t.Union([
                  t.Literal('none'),
                  t.Literal('consent'),
                  t.Literal('login'),
                  t.Literal('omit'),
                ]),
              ),
              pkce: t.Optional(t.Boolean()),
              pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
              authorizationMethod: t.Optional(
                t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
              ),
              grantType: t.Optional(
                t.Union([
                  t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
                  t.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: t.Optional(t.Record(t.String(), t.String())),
              type: t.Literal('OAUTH2'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              displayName: t.String(),
              description: t.Optional(t.String()),
              type: t.Literal('SECRET_TEXT'),
              required: t.Boolean(),
              defaultValue: t.Optional(t.Unknown()),
            },
            { additionalProperties: false },
          ),
        ]),
        t.Array(
          t.Union([
            t.Object(
              {
                displayName: t.String(),
                description: t.Optional(t.String()),
                username: t.Object(
                  { displayName: t.String(), description: t.Optional(t.String()) },
                  { additionalProperties: false },
                ),
                password: t.Object(
                  { displayName: t.String(), description: t.Optional(t.String()) },
                  { additionalProperties: false },
                ),
                type: t.Literal('BASIC_AUTH'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                displayName: t.String(),
                description: t.Optional(t.String()),
                props: t.Record(
                  t.String(),
                  t.Union([
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('SHORT_TEXT'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('LONG_TEXT'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('NUMBER'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        type: t.Literal('CHECKBOX'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        displayName: t.String(),
                        description: t.Optional(t.String()),
                        options: t.Object(
                          {
                            disabled: t.Optional(t.Boolean()),
                            placeholder: t.Optional(t.String()),
                            options: t.Array(
                              t.Object(
                                { label: t.String(), value: t.Unknown() },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        type: t.Literal('STATIC_DROPDOWN'),
                        required: t.Boolean(),
                        defaultValue: t.Optional(t.Unknown()),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                type: t.Literal('CUSTOM_AUTH'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                displayName: t.String(),
                description: t.Optional(t.String()),
                props: t.Optional(
                  t.Record(
                    t.String(),
                    t.Union([
                      t.Object(
                        {
                          displayName: t.String(),
                          description: t.Optional(t.String()),
                          type: t.Literal('SHORT_TEXT'),
                          required: t.Boolean(),
                          defaultValue: t.Optional(t.Unknown()),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          displayName: t.String(),
                          description: t.Optional(t.String()),
                          type: t.Literal('SECRET_TEXT'),
                          required: t.Boolean(),
                          defaultValue: t.Optional(t.Unknown()),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          displayName: t.String(),
                          description: t.Optional(t.String()),
                          options: t.Object(
                            {
                              disabled: t.Optional(t.Boolean()),
                              placeholder: t.Optional(t.String()),
                              options: t.Array(
                                t.Object(
                                  { label: t.String(), value: t.Unknown() },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          type: t.Literal('STATIC_DROPDOWN'),
                          required: t.Boolean(),
                          defaultValue: t.Optional(t.Unknown()),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                  ),
                ),
                authUrl: t.String(),
                tokenUrl: t.String(),
                scope: t.Array(t.String()),
                prompt: t.Optional(
                  t.Union([
                    t.Literal('none'),
                    t.Literal('consent'),
                    t.Literal('login'),
                    t.Literal('omit'),
                  ]),
                ),
                pkce: t.Optional(t.Boolean()),
                pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
                authorizationMethod: t.Optional(
                  t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
                ),
                grantType: t.Optional(
                  t.Union([
                    t.UnionEnum(['authorization_code', 'client_credentials'], {
                      default: undefined,
                    }),
                    t.Literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: t.Optional(t.Record(t.String(), t.String())),
                type: t.Literal('OAUTH2'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                displayName: t.String(),
                description: t.Optional(t.String()),
                type: t.Literal('SECRET_TEXT'),
                required: t.Boolean(),
                defaultValue: t.Optional(t.Unknown()),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ]),
    ),
    version: t.String(),
    categories: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ARTIFICIAL_INTELLIGENCE',
            'COMMUNICATION',
            'COMMERCE',
            'CORE',
            'UNIVERSAL_AI',
            'FLOW_CONTROL',
            'BUSINESS_INTELLIGENCE',
            'ACCOUNTING',
            'PRODUCTIVITY',
            'CONTENT_AND_FILES',
            'DEVELOPER_TOOLS',
            'CUSTOMER_SUPPORT',
            'FORMS_AND_SURVEYS',
            'HUMAN_RESOURCES',
            'PAYMENT_PROCESSING',
            'MARKETING',
            'SALES_AND_CRM',
          ],
          { default: undefined },
        ),
      ),
    ),
    minimumSupportedRelease: t.Optional(t.String()),
    maximumSupportedRelease: t.Optional(t.String()),
    i18n: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
    actions: t.Record(
      t.String(),
      t.Object(
        {
          name: t.String(),
          displayName: t.String(),
          description: t.String(),
          props: t.Record(
            t.String(),
            t.Union([
              t.Union([
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MARKDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object(
                      {
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(
                          t.Object(
                            { label: t.String(), value: t.Unknown() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object(
                      {
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(
                          t.Object(
                            { label: t.String(), value: t.Unknown() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    refreshers: t.Array(t.String()),
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DYNAMIC'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    properties: t.Record(
                      t.String(),
                      t.Union([
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('SHORT_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('LONG_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('MULTI_SELECT_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                            refreshers: t.Array(t.String()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('CHECKBOX'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('NUMBER'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('FILE'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('DATE_TIME'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                    ),
                    type: t.Literal('ARRAY'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('OBJECT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('JSON'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DATE_TIME'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('FILE'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('COLOR'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
              ]),
              t.Union([
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    username: t.Object(
                      { displayName: t.String(), description: t.Optional(t.String()) },
                      { additionalProperties: false },
                    ),
                    password: t.Object(
                      { displayName: t.String(), description: t.Optional(t.String()) },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('BASIC_AUTH'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    props: t.Record(
                      t.String(),
                      t.Union([
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('SHORT_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('LONG_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('NUMBER'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('CHECKBOX'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                    ),
                    type: t.Literal('CUSTOM_AUTH'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    props: t.Optional(
                      t.Record(
                        t.String(),
                        t.Union([
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              type: t.Literal('SHORT_TEXT'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              type: t.Literal('SECRET_TEXT'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              options: t.Object(
                                {
                                  disabled: t.Optional(t.Boolean()),
                                  placeholder: t.Optional(t.String()),
                                  options: t.Array(
                                    t.Object(
                                      { label: t.String(), value: t.Unknown() },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              type: t.Literal('STATIC_DROPDOWN'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      ),
                    ),
                    authUrl: t.String(),
                    tokenUrl: t.String(),
                    scope: t.Array(t.String()),
                    prompt: t.Optional(
                      t.Union([
                        t.Literal('none'),
                        t.Literal('consent'),
                        t.Literal('login'),
                        t.Literal('omit'),
                      ]),
                    ),
                    pkce: t.Optional(t.Boolean()),
                    pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
                    authorizationMethod: t.Optional(
                      t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
                    ),
                    grantType: t.Optional(
                      t.Union([
                        t.UnionEnum(['authorization_code', 'client_credentials'], {
                          default: undefined,
                        }),
                        t.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: t.Optional(t.Record(t.String(), t.String())),
                    type: t.Literal('OAUTH2'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SECRET_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ]),
          ),
          requireAuth: t.Boolean(),
          errorHandlingOptions: t.Optional(
            t.Object(
              {
                retryOnFailure: t.Object(
                  { defaultValue: t.Optional(t.Boolean()), hide: t.Optional(t.Boolean()) },
                  { additionalProperties: false },
                ),
                continueOnFailure: t.Object(
                  { defaultValue: t.Optional(t.Boolean()), hide: t.Optional(t.Boolean()) },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    triggers: t.Record(
      t.String(),
      t.Object(
        {
          name: t.String(),
          displayName: t.String(),
          description: t.String(),
          props: t.Record(
            t.String(),
            t.Union([
              t.Union([
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SHORT_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('LONG_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MARKDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('CHECKBOX'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object(
                      {
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(
                          t.Object(
                            { label: t.String(), value: t.Unknown() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('STATIC_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    options: t.Object(
                      {
                        disabled: t.Optional(t.Boolean()),
                        placeholder: t.Optional(t.String()),
                        options: t.Array(
                          t.Object(
                            { label: t.String(), value: t.Unknown() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('MULTI_SELECT_DROPDOWN'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                    refreshers: t.Array(t.String()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    refreshers: t.Array(t.String()),
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DYNAMIC'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('NUMBER'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    properties: t.Record(
                      t.String(),
                      t.Union([
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('SHORT_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('LONG_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('MULTI_SELECT_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                            refreshers: t.Array(t.String()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('CHECKBOX'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('NUMBER'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('FILE'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('DATE_TIME'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                    ),
                    type: t.Literal('ARRAY'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('OBJECT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('JSON'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('DATE_TIME'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('FILE'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('COLOR'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
              ]),
              t.Union([
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    username: t.Object(
                      { displayName: t.String(), description: t.Optional(t.String()) },
                      { additionalProperties: false },
                    ),
                    password: t.Object(
                      { displayName: t.String(), description: t.Optional(t.String()) },
                      { additionalProperties: false },
                    ),
                    type: t.Literal('BASIC_AUTH'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    props: t.Record(
                      t.String(),
                      t.Union([
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('SHORT_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('LONG_TEXT'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('NUMBER'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            type: t.Literal('CHECKBOX'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                        t.Object(
                          {
                            displayName: t.String(),
                            description: t.Optional(t.String()),
                            options: t.Object(
                              {
                                disabled: t.Optional(t.Boolean()),
                                placeholder: t.Optional(t.String()),
                                options: t.Array(
                                  t.Object(
                                    { label: t.String(), value: t.Unknown() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: t.Literal('STATIC_DROPDOWN'),
                            required: t.Boolean(),
                            defaultValue: t.Optional(t.Unknown()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                    ),
                    type: t.Literal('CUSTOM_AUTH'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    props: t.Optional(
                      t.Record(
                        t.String(),
                        t.Union([
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              type: t.Literal('SHORT_TEXT'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              type: t.Literal('SECRET_TEXT'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                          t.Object(
                            {
                              displayName: t.String(),
                              description: t.Optional(t.String()),
                              options: t.Object(
                                {
                                  disabled: t.Optional(t.Boolean()),
                                  placeholder: t.Optional(t.String()),
                                  options: t.Array(
                                    t.Object(
                                      { label: t.String(), value: t.Unknown() },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              type: t.Literal('STATIC_DROPDOWN'),
                              required: t.Boolean(),
                              defaultValue: t.Optional(t.Unknown()),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      ),
                    ),
                    authUrl: t.String(),
                    tokenUrl: t.String(),
                    scope: t.Array(t.String()),
                    prompt: t.Optional(
                      t.Union([
                        t.Literal('none'),
                        t.Literal('consent'),
                        t.Literal('login'),
                        t.Literal('omit'),
                      ]),
                    ),
                    pkce: t.Optional(t.Boolean()),
                    pkceMethod: t.Optional(t.Union([t.Literal('plain'), t.Literal('S256')])),
                    authorizationMethod: t.Optional(
                      t.UnionEnum(['HEADER', 'BODY'], { default: undefined }),
                    ),
                    grantType: t.Optional(
                      t.Union([
                        t.UnionEnum(['authorization_code', 'client_credentials'], {
                          default: undefined,
                        }),
                        t.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: t.Optional(t.Record(t.String(), t.String())),
                    type: t.Literal('OAUTH2'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    displayName: t.String(),
                    description: t.Optional(t.String()),
                    type: t.Literal('SECRET_TEXT'),
                    required: t.Boolean(),
                    defaultValue: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ]),
          ),
          errorHandlingOptions: t.Optional(
            t.Object(
              {
                retryOnFailure: t.Object(
                  { defaultValue: t.Optional(t.Boolean()), hide: t.Optional(t.Boolean()) },
                  { additionalProperties: false },
                ),
                continueOnFailure: t.Object(
                  { defaultValue: t.Optional(t.Boolean()), hide: t.Optional(t.Boolean()) },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.UnionEnum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL'], {
            default: undefined,
          }),
          sampleData: t.Unknown(),
          handshakeConfiguration: t.Optional(t.Unknown()),
          renewConfiguration: t.Optional(
            t.Union([
              t.Object(
                { strategy: t.Literal('CRON'), cronExpression: t.String() },
                { additionalProperties: false },
              ),
              t.Object({ strategy: t.Literal('NONE') }, { additionalProperties: false }),
            ]),
          ),
          testStrategy: t.UnionEnum(['SIMULATION', 'TEST_FUNCTION'], { default: undefined }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const GitRepoSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    remoteUrl: t.String(),
    branch: t.String(),
    branchType: t.UnionEnum(['PRODUCTION', 'DEVELOPMENT'], { default: undefined }),
    projectId: t.String(),
    slug: t.String(),
  },
  { additionalProperties: false },
)

export const ProjectReleaseSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    projectId: t.String(),
    name: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    importedBy: t.Optional(t.Union([t.String(), t.Null()])),
    fileId: t.String(),
    type: t.UnionEnum(['GIT', 'PROJECT', 'ROLLBACK'], { default: undefined }),
    importedByUser: t.Optional(UserSchema),
  },
  { additionalProperties: false },
)

export const EmbeddingSchema = t.Object(
  {
    allowedEmbedOrigins: t.Array(t.String({ format: 'uri', maxLength: 300 }), {
      minItems: 1,
      maxItems: 50,
    }),
  },
  { additionalProperties: false },
)

export const VariableInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  name: t.String(),
  projectId: t.String(),
  platformId: t.String(),
  ownerId: t.Optional(t.Union([t.String(), t.Null()])),
  owner: t.Optional(t.Union([UserInputSchema, t.Null()])),
  metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
})

export const VariableSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    name: t.String(),
    projectId: t.String(),
    platformId: t.String(),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    owner: t.Optional(t.Union([UserSchema, t.Null()])),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { additionalProperties: false },
)

export const AuditLogRetentionUpdatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('audit.log.retention.updated'),
  data: t.Object({
    previousRetentionDays: t.Union([t.Number(), t.Null()]),
    retentionDays: t.Union([t.Number(), t.Null()]),
    instanceLimitDays: t.Union([t.Number(), t.Null()]),
  }),
})

export const AuditLogRetentionUpdatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('audit.log.retention.updated'),
    data: t.Object(
      {
        previousRetentionDays: t.Union([t.Number(), t.Null()]),
        retentionDays: t.Union([t.Number(), t.Null()]),
        instanceLimitDays: t.Union([t.Number(), t.Null()]),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AuthenticationEmailEnabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.email.enabled'),
  data: t.Object({}),
})

export const AuthenticationEmailEnabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.email.enabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationEmailDisabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.email.disabled'),
  data: t.Object({}),
})

export const AuthenticationEmailDisabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.email.disabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationGoogleEnabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.google.enabled'),
  data: t.Object({}),
})

export const AuthenticationGoogleEnabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.google.enabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationGoogleDisabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.google.disabled'),
  data: t.Object({}),
})

export const AuthenticationGoogleDisabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.google.disabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationAllowedDomainAddedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.allowed.domain.added'),
  data: t.Object({ domain: t.String() }),
})

export const AuthenticationAllowedDomainAddedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.allowed.domain.added'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationAllowedDomainRemovedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.allowed.domain.removed'),
  data: t.Object({ domain: t.String() }),
})

export const AuthenticationAllowedDomainRemovedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.allowed.domain.removed'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.allowed.domain.enforcement.enabled'),
  data: t.Object({}),
})

export const AuthenticationAllowedDomainEnforcementEnabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.allowed.domain.enforcement.enabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('authentication.allowed.domain.enforcement.disabled'),
  data: t.Object({}),
})

export const AuthenticationAllowedDomainEnforcementDisabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('authentication.allowed.domain.enforcement.disabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoDomainAddedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.domain.added'),
  data: t.Object({ domain: t.String() }),
})

export const SsoDomainAddedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.domain.added'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoDomainVerifiedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.domain.verified'),
  data: t.Object({ domain: t.String() }),
})

export const SsoDomainVerifiedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.domain.verified'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoDomainVerificationCancelledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.domain.verification.cancelled'),
  data: t.Object({ domain: t.String() }),
})

export const SsoDomainVerificationCancelledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.domain.verification.cancelled'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoDomainRemovedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.domain.removed'),
  data: t.Object({ domain: t.String() }),
})

export const SsoDomainRemovedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.domain.removed'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoDomainExpiredInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.domain.expired'),
  data: t.Object({ domain: t.String() }),
})

export const SsoDomainExpiredSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.domain.expired'),
    data: t.Object({ domain: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoSamlConnectedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.saml.connected'),
  data: t.Object({}),
})

export const SsoSamlConnectedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.saml.connected'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoSamlReplacedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.saml.replaced'),
  data: t.Object({}),
})

export const SsoSamlReplacedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.saml.replaced'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoSamlDisabledInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('sso.saml.disabled'),
  data: t.Object({}),
})

export const SsoSamlDisabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.saml.disabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoSamlEnabledSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.saml.enabled'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SsoSamlRemovedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('sso.saml.removed'),
    data: t.Object({}, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const AgentActionExecutedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.action.executed'),
    data: t.Object(
      {
        source: t.UnionEnum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER'], {
          default: undefined,
        }),
        conversation: t.Optional(
          t.Object(
            {
              id: t.String(),
              source: t.UnionEnum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER'], {
                default: undefined,
              }),
            },
            { additionalProperties: false },
          ),
        ),
        agent: t.Optional(
          t.Object(
            { id: t.String(), displayName: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
        ),
        flow: t.Optional(
          t.Object({ id: t.String(), runId: t.String() }, { additionalProperties: false }),
        ),
        action: t.Union([
          t.Object(
            {
              kind: t.Literal('PIECE'),
              pieceName: t.String(),
              pieceDisplayName: t.String(),
              actionName: t.String(),
              displayName: t.String(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            { kind: t.Literal('FLOW'), flowId: t.String(), displayName: t.String() },
            { additionalProperties: false },
          ),
        ]),
        outcome: t.Optional(t.UnionEnum(['SUCCEEDED', 'FAILED'], { default: undefined })),
        connection: t.Optional(
          t.Object(
            { externalId: t.String(), label: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowApprovalRequestedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.approval.requested'),
  data: t.Object({
    approvalRequestId: t.String(),
    flowId: t.String(),
    flowVersionId: t.String(),
    flowDisplayName: t.Optional(t.String()),
    rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FlowApprovalRequestedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.approval.requested'),
    data: t.Object(
      {
        approvalRequestId: t.String(),
        flowId: t.String(),
        flowVersionId: t.String(),
        flowDisplayName: t.Optional(t.String()),
        rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowApprovalGrantedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.approval.granted'),
  data: t.Object({
    approvalRequestId: t.String(),
    flowId: t.String(),
    flowVersionId: t.String(),
    flowDisplayName: t.Optional(t.String()),
    rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FlowApprovalGrantedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.approval.granted'),
    data: t.Object(
      {
        approvalRequestId: t.String(),
        flowId: t.String(),
        flowVersionId: t.String(),
        flowDisplayName: t.Optional(t.String()),
        rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowApprovalRejectedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.approval.rejected'),
  data: t.Object({
    approvalRequestId: t.String(),
    flowId: t.String(),
    flowVersionId: t.String(),
    flowDisplayName: t.Optional(t.String()),
    rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FlowApprovalRejectedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.approval.rejected'),
    data: t.Object(
      {
        approvalRequestId: t.String(),
        flowId: t.String(),
        flowVersionId: t.String(),
        flowDisplayName: t.Optional(t.String()),
        rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowApprovalWithdrawnInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.approval.withdrawn'),
  data: t.Object({
    approvalRequestId: t.String(),
    flowId: t.String(),
    flowVersionId: t.String(),
    flowDisplayName: t.Optional(t.String()),
    rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
  }),
})

export const FlowApprovalWithdrawnSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.approval.withdrawn'),
    data: t.Object(
      {
        approvalRequestId: t.String(),
        flowId: t.String(),
        flowVersionId: t.String(),
        flowDisplayName: t.Optional(t.String()),
        rejectionReason: t.Optional(t.Union([t.String(), t.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowPiecesUpgradedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.pieces.upgraded'),
  data: t.Object({
    flowId: t.String(),
    flowVersionId: t.String(),
    steps: t.Array(
      t.Object({
        stepName: t.String(),
        actionOrTriggerName: t.String(),
        decision: t.UnionEnum(['UPGRADED', 'KEPT'], { default: undefined }),
        prevVersion: t.String(),
        newVersion: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
})

export const FlowPiecesUpgradedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.pieces.upgraded'),
    data: t.Object(
      {
        flowId: t.String(),
        flowVersionId: t.String(),
        steps: t.Array(
          t.Object(
            {
              stepName: t.String(),
              actionOrTriggerName: t.String(),
              decision: t.UnionEnum(['UPGRADED', 'KEPT'], { default: undefined }),
              prevVersion: t.String(),
              newVersion: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowPiecesRevertedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.pieces.reverted'),
  data: t.Object({
    flowId: t.String(),
    flowVersionId: t.String(),
    steps: t.Array(
      t.Object({
        stepName: t.String(),
        actionOrTriggerName: t.String(),
        prevVersion: t.String(),
        newVersion: t.String(),
      }),
    ),
  }),
})

export const FlowPiecesRevertedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.pieces.reverted'),
    data: t.Object(
      {
        flowId: t.String(),
        flowVersionId: t.String(),
        steps: t.Array(
          t.Object(
            {
              stepName: t.String(),
              actionOrTriggerName: t.String(),
              prevVersion: t.String(),
              newVersion: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FlowRunResumedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('flow.run.resumed'),
  data: t.Object({
    flowRun: t.Object({
      id: t.String(),
      startTime: t.Optional(t.Union([t.String(), t.Null()])),
      finishTime: t.Optional(t.Union([t.String(), t.Null()])),
      duration: t.Optional(t.Number()),
      triggeredBy: t.Optional(t.String()),
      environment: t.String(),
      flowId: t.String(),
      flowVersionId: t.String(),
      stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
      flowDisplayName: t.Optional(t.String()),
      status: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const FlowRunResumedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('flow.run.resumed'),
    data: t.Object(
      {
        flowRun: t.Object(
          {
            id: t.String(),
            startTime: t.Optional(t.Union([t.String(), t.Null()])),
            finishTime: t.Optional(t.Union([t.String(), t.Null()])),
            duration: t.Optional(t.Number()),
            triggeredBy: t.Optional(t.String()),
            environment: t.String(),
            flowId: t.String(),
            flowVersionId: t.String(),
            stepNameToTest: t.Optional(t.Union([t.String(), t.Null()])),
            flowDisplayName: t.Optional(t.String()),
            status: t.String(),
          },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AgentCreatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.created'),
  data: t.Object({
    agent: t.Object({
      id: t.String(),
      displayName: t.String(),
      publishedDigest: t.Optional(t.String()),
      publishedToolNames: t.Optional(t.Array(t.String())),
    }),
  }),
})

export const AgentCreatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.created'),
    data: t.Object(
      {
        agent: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            publishedDigest: t.Optional(t.String()),
            publishedToolNames: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AgentUpdatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.updated'),
  data: t.Object({
    agent: t.Object({
      id: t.String(),
      displayName: t.String(),
      publishedDigest: t.Optional(t.String()),
      publishedToolNames: t.Optional(t.Array(t.String())),
    }),
  }),
})

export const AgentUpdatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.updated'),
    data: t.Object(
      {
        agent: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            publishedDigest: t.Optional(t.String()),
            publishedToolNames: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AgentDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.deleted'),
  data: t.Object({
    agent: t.Object({
      id: t.String(),
      displayName: t.String(),
      publishedDigest: t.Optional(t.String()),
      publishedToolNames: t.Optional(t.Array(t.String())),
    }),
  }),
})

export const AgentDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.deleted'),
    data: t.Object(
      {
        agent: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            publishedDigest: t.Optional(t.String()),
            publishedToolNames: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AgentPublishedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.published'),
  data: t.Object({
    agent: t.Object({
      id: t.String(),
      displayName: t.String(),
      publishedDigest: t.Optional(t.String()),
      publishedToolNames: t.Optional(t.Array(t.String())),
    }),
  }),
})

export const AgentPublishedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.published'),
    data: t.Object(
      {
        agent: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            publishedDigest: t.Optional(t.String()),
            publishedToolNames: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AgentUnpublishedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('agent.unpublished'),
  data: t.Object({
    agent: t.Object({
      id: t.String(),
      displayName: t.String(),
      publishedDigest: t.Optional(t.String()),
      publishedToolNames: t.Optional(t.Array(t.String())),
    }),
  }),
})

export const AgentUnpublishedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('agent.unpublished'),
    data: t.Object(
      {
        agent: t.Object(
          {
            id: t.String(),
            displayName: t.String(),
            publishedDigest: t.Optional(t.String()),
            publishedToolNames: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const VariableUpsertedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('variable.upserted'),
  data: t.Object({
    variable: t.Object({
      id: t.String(),
      name: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const VariableUpsertedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('variable.upserted'),
    data: t.Object(
      {
        variable: t.Object(
          { id: t.String(), name: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const VariableDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('variable.deleted'),
  data: t.Object({
    variable: t.Object({
      id: t.String(),
      name: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const VariableDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('variable.deleted'),
    data: t.Object(
      {
        variable: t.Object(
          { id: t.String(), name: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const VariableValueRevealedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('variable.value.revealed'),
  data: t.Object({
    variable: t.Object({
      id: t.String(),
      name: t.String(),
      created: t.String(),
      updated: t.String(),
    }),
    project: t.Optional(t.Object({ displayName: t.String() })),
  }),
})

export const VariableValueRevealedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('variable.value.revealed'),
    data: t.Object(
      {
        variable: t.Object(
          { id: t.String(), name: t.String(), created: t.String(), updated: t.String() },
          { additionalProperties: false },
        ),
        project: t.Optional(t.Object({ displayName: t.String() }, { additionalProperties: false })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ProjectRoleUpdatedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('project.role.updated'),
  data: t.Object({
    projectRole: t.Object({
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      name: t.String(),
      permissions: t.Array(t.String()),
      platformId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
})

export const ProjectRoleUpdatedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('project.role.updated'),
    data: t.Object(
      {
        projectRole: t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            name: t.String(),
            permissions: t.Array(t.String()),
            platformId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ProjectRoleDeletedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('project.role.deleted'),
  data: t.Object({
    projectRole: t.Object({
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      name: t.String(),
      permissions: t.Array(t.String()),
      platformId: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  }),
})

export const ProjectRoleDeletedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('project.role.deleted'),
    data: t.Object(
      {
        projectRole: t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            name: t.String(),
            permissions: t.Array(t.String()),
            platformId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ProjectReplacedInputSchema = t.Object({
  id: t.String(),
  created: t.String(),
  updated: t.String(),
  platformId: t.String(),
  projectId: t.Optional(t.String()),
  projectDisplayName: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  userEmail: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  action: t.Literal('project.replaced'),
  data: t.Object({
    sourceActivepiecesVersion: t.String(),
    applied: t.Object({
      flowsCreated: t.Number(),
      flowsUpdated: t.Number(),
      flowsDeleted: t.Number(),
      flowsUnchanged: t.Number(),
      tablesCreated: t.Number(),
      tablesUpdated: t.Number(),
      tablesDeleted: t.Number(),
      tablesUnchanged: t.Number(),
      foldersCreated: t.Number(),
      foldersUpdated: t.Number(),
      foldersDeleted: t.Number(),
      foldersUnchanged: t.Number(),
      connectionsCreated: t.Number(),
      connectionsUpdated: t.Number(),
      connectionsUnchanged: t.Number(),
    }),
    failedCount: t.Number(),
    outcome: t.UnionEnum(['SUCCESS', 'PARTIAL_FAILURE'], { default: undefined }),
    durationMs: t.Number(),
  }),
})

export const ProjectReplacedSchema = t.Object(
  {
    id: t.String(),
    created: t.String(),
    updated: t.String(),
    platformId: t.String(),
    projectId: t.Optional(t.String()),
    projectDisplayName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    action: t.Literal('project.replaced'),
    data: t.Object(
      {
        sourceActivepiecesVersion: t.String(),
        applied: t.Object(
          {
            flowsCreated: t.Number(),
            flowsUpdated: t.Number(),
            flowsDeleted: t.Number(),
            flowsUnchanged: t.Number(),
            tablesCreated: t.Number(),
            tablesUpdated: t.Number(),
            tablesDeleted: t.Number(),
            tablesUnchanged: t.Number(),
            foldersCreated: t.Number(),
            foldersUpdated: t.Number(),
            foldersDeleted: t.Number(),
            foldersUnchanged: t.Number(),
            connectionsCreated: t.Number(),
            connectionsUpdated: t.Number(),
            connectionsUnchanged: t.Number(),
          },
          { additionalProperties: false },
        ),
        failedCount: t.Number(),
        outcome: t.UnionEnum(['SUCCESS', 'PARTIAL_FAILURE'], { default: undefined }),
        durationMs: t.Number(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)
