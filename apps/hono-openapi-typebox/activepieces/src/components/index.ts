import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object(
  {
    id: Type.String(),
    email: Type.String(),
    firstName: Type.String(),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')]),
    externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platformRole: Type.Union([
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('OPERATOR'),
    ]),
    lastName: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    lastActiveDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'user', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const AppConnectionSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    externalId: Type.String(),
    displayName: Type.String(),
    type: Type.Union([
      Type.Literal('OAUTH2'),
      Type.Literal('PLATFORM_OAUTH2'),
      Type.Literal('CLOUD_OAUTH2'),
      Type.Literal('SECRET_TEXT'),
      Type.Literal('BASIC_AUTH'),
      Type.Literal('CUSTOM_AUTH'),
      Type.Literal('NO_AUTH'),
    ]),
    pieceName: Type.String(),
    projectIds: Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')]),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    flowIds: Type.Optional(
      Type.Union([Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })), Type.Null()]),
    ),
    pieceVersion: Type.String(),
    preSelectForNewProjects: Type.Boolean(),
    usingSecretManager: Type.Boolean(),
  },
  { ref: 'app-connection', additionalProperties: false },
)

export type AppConnection = Static<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = Static<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.created'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.createdInput' },
)

export type FlowCreatedInput = Static<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.updated'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      flowVersion: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        flowId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      request: Type.Union([
        Type.Object(
          {
            type: Type.Literal('MOVE_ACTION'),
            request: Type.Object({
              name: Type.String(),
              newParentStep: Type.String(),
              stepLocationRelativeToNewParent: Type.Optional(
                Type.Union([
                  Type.Literal('AFTER'),
                  Type.Literal('INSIDE_LOOP'),
                  Type.Literal('INSIDE_BATCH'),
                  Type.Literal('INSIDE_BRANCH'),
                  Type.Literal('INSIDE_ON_SUCCESS_BRANCH'),
                  Type.Literal('INSIDE_ON_FAILURE_BRANCH'),
                ]),
              ),
              branchIndex: Type.Optional(Type.Number()),
            }),
          },
          { description: 'Move Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('CHANGE_STATUS'),
            request: Type.Object({
              status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
            }),
          },
          { description: 'Change Status' },
        ),
        Type.Object(
          {
            type: Type.Literal('LOCK_AND_PUBLISH'),
            request: Type.Object({
              status: Type.Optional(
                Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
              ),
            }),
          },
          { description: 'Lock and Publish' },
        ),
        Type.Object(
          {
            type: Type.Literal('USE_AS_DRAFT'),
            request: Type.Object({ versionId: Type.String() }),
          },
          { description: 'Copy as Draft' },
        ),
        Type.Object(
          { type: Type.Literal('LOCK_FLOW'), request: Type.Object({}) },
          { description: 'Lock Flow' },
        ),
        Type.Object(
          {
            type: Type.Literal('IMPORT_FLOW'),
            request: Type.Object({
              displayName: Type.String(),
              trigger: Type.Union([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  lastUpdatedDate: Type.String(),
                  type: Type.Literal('PIECE_TRIGGER'),
                  settings: Type.Object({
                    sampleData: Type.Optional(
                      Type.Object({
                        sampleDataFileId: Type.Optional(Type.String()),
                        sampleDataInputFileId: Type.Optional(Type.String()),
                        lastTestDate: Type.Optional(Type.String()),
                      }),
                    ),
                    propertySettings: Type.Record(
                      Type.String(),
                      Type.Object({
                        type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                        schema: Type.Optional(Type.Any()),
                      }),
                      { propertyNames: Type.String() },
                    ),
                    customLogoUrl: Type.Optional(Type.String()),
                    pieceName: Type.String(),
                    pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                    triggerName: Type.Optional(Type.String()),
                    input: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                  }),
                }),
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  lastUpdatedDate: Type.String(),
                  type: Type.Literal('EMPTY'),
                  settings: Type.Any(),
                }),
              ]),
              schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              notes: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      content: Type.String(),
                      ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      color: Type.Union([
                        Type.Literal('orange'),
                        Type.Literal('red'),
                        Type.Literal('green'),
                        Type.Literal('blue'),
                        Type.Literal('purple'),
                        Type.Literal('yellow'),
                      ]),
                      position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                      size: Type.Object({ width: Type.Number(), height: Type.Number() }),
                      createdAt: Type.String(),
                      updatedAt: Type.String(),
                    }),
                  ),
                  Type.Null(),
                ]),
              ),
            }),
          },
          { description: 'Import Flow' },
        ),
        Type.Object(
          {
            type: Type.Literal('CHANGE_NAME'),
            request: Type.Object({ displayName: Type.String() }),
          },
          { description: 'Change Name' },
        ),
        Type.Object(
          {
            type: Type.Literal('DELETE_ACTION'),
            request: Type.Object({ names: Type.Array(Type.String()) }),
          },
          { description: 'Delete Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('UPDATE_ACTION'),
            request: Type.Union([
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('CODE'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    sourceCode: Type.Object({ packageJson: Type.String(), code: Type.String() }),
                    input: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                    errorHandlingOptions: Type.Optional(
                      Type.Object({
                        continueOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                        retryOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                      }),
                    ),
                    useDeno: Type.Optional(Type.Boolean()),
                  }),
                }),
              ]),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('LOOP_ON_ITEMS'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    items: Type.String(),
                  }),
                }),
              ]),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('PROCESS_IN_BATCHES'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    items: Type.String(),
                    batchSize: Type.Optional(Type.Number({ default: 10 })),
                    timeoutSeconds: Type.Optional(Type.Number()),
                    errorHandlingOptions: Type.Optional(
                      Type.Object({
                        continueOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                        retryOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                      }),
                    ),
                  }),
                }),
              ]),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('PIECE'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    propertySettings: Type.Record(
                      Type.String(),
                      Type.Object({
                        type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                        schema: Type.Optional(Type.Any()),
                      }),
                      { propertyNames: Type.String() },
                    ),
                    pieceName: Type.String(),
                    pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                    actionName: Type.Optional(Type.String()),
                    input: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                    errorHandlingOptions: Type.Optional(
                      Type.Object({
                        continueOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                        retryOnFailure: Type.Optional(
                          Type.Object({ value: Type.Optional(Type.Boolean()) }),
                        ),
                      }),
                    ),
                  }),
                }),
              ]),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('ROUTER'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    branches: Type.Array(
                      Type.Union([
                        Type.Object({
                          conditions: Type.Array(
                            Type.Array(
                              Type.Union([
                                Type.Object({
                                  firstValue: Type.String(),
                                  secondValue: Type.String(),
                                  caseSensitive: Type.Optional(Type.Boolean()),
                                  operator: Type.Optional(
                                    Type.Union([
                                      Type.Literal('TEXT_CONTAINS'),
                                      Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                      Type.Literal('TEXT_EXACTLY_MATCHES'),
                                      Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      Type.Literal('TEXT_START_WITH'),
                                      Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                      Type.Literal('TEXT_ENDS_WITH'),
                                      Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                      Type.Literal('LIST_CONTAINS'),
                                      Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                Type.Object({
                                  firstValue: Type.String(),
                                  secondValue: Type.String(),
                                  operator: Type.Optional(
                                    Type.Union([
                                      Type.Literal('NUMBER_IS_GREATER_THAN'),
                                      Type.Literal('NUMBER_IS_LESS_THAN'),
                                      Type.Literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                Type.Object({
                                  firstValue: Type.String(),
                                  secondValue: Type.String(),
                                  operator: Type.Optional(
                                    Type.Union([
                                      Type.Literal('DATE_IS_BEFORE'),
                                      Type.Literal('DATE_IS_EQUAL'),
                                      Type.Literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                Type.Object({
                                  firstValue: Type.String(),
                                  operator: Type.Optional(
                                    Type.Union([
                                      Type.Literal('EXISTS'),
                                      Type.Literal('DOES_NOT_EXIST'),
                                      Type.Literal('BOOLEAN_IS_TRUE'),
                                      Type.Literal('BOOLEAN_IS_FALSE'),
                                      Type.Literal('LIST_IS_EMPTY'),
                                      Type.Literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: Type.Literal('CONDITION'),
                          branchName: Type.String(),
                        }),
                        Type.Object({
                          branchType: Type.Literal('FALLBACK'),
                          branchName: Type.String(),
                        }),
                      ]),
                    ),
                    executionType: Type.Union([
                      Type.Literal('EXECUTE_ALL_MATCH'),
                      Type.Literal('EXECUTE_FIRST_MATCH'),
                    ]),
                  }),
                }),
              ]),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  skip: Type.Optional(Type.Boolean()),
                  type: Type.Literal('AI_ROUTER'),
                }),
                Type.Object({
                  settings: Type.Object({
                    customLogoUrl: Type.Optional(Type.String()),
                    text: Type.String(),
                    question: Type.String(),
                    branches: Type.Array(
                      Type.Union([
                        Type.Object({
                          branchType: Type.Literal('CONDITION'),
                          branchName: Type.String(),
                          description: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          branchType: Type.Literal('FALLBACK'),
                          branchName: Type.String(),
                          description: Type.Optional(Type.String()),
                        }),
                      ]),
                    ),
                    matchMode: Type.Optional(
                      Type.Union([Type.Literal('BEST_MATCH'), Type.Literal('ALL_MATCHES')]),
                    ),
                    minConfidence: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                    model: Type.Optional(Type.String()),
                  }),
                }),
              ]),
            ]),
          },
          { description: 'Update Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('ADD_ACTION'),
            request: Type.Object({
              parentStep: Type.String(),
              stepLocationRelativeToParent: Type.Optional(
                Type.Union([
                  Type.Literal('AFTER'),
                  Type.Literal('INSIDE_LOOP'),
                  Type.Literal('INSIDE_BATCH'),
                  Type.Literal('INSIDE_BRANCH'),
                  Type.Literal('INSIDE_ON_SUCCESS_BRANCH'),
                  Type.Literal('INSIDE_ON_FAILURE_BRANCH'),
                ]),
              ),
              branchIndex: Type.Optional(Type.Number()),
              action: Type.Union([
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('CODE'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      sourceCode: Type.Object({ packageJson: Type.String(), code: Type.String() }),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                      errorHandlingOptions: Type.Optional(
                        Type.Object({
                          continueOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                          retryOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                        }),
                      ),
                      useDeno: Type.Optional(Type.Boolean()),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('LOOP_ON_ITEMS'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      items: Type.String(),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('PROCESS_IN_BATCHES'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      items: Type.String(),
                      batchSize: Type.Optional(Type.Number({ default: 10 })),
                      timeoutSeconds: Type.Optional(Type.Number()),
                      errorHandlingOptions: Type.Optional(
                        Type.Object({
                          continueOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                          retryOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                        }),
                      ),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('PIECE'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      actionName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                      errorHandlingOptions: Type.Optional(
                        Type.Object({
                          continueOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                          retryOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                        }),
                      ),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('ROUTER'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      branches: Type.Array(
                        Type.Union([
                          Type.Object({
                            conditions: Type.Array(
                              Type.Array(
                                Type.Union([
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    caseSensitive: Type.Optional(Type.Boolean()),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('TEXT_CONTAINS'),
                                        Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                        Type.Literal('TEXT_EXACTLY_MATCHES'),
                                        Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        Type.Literal('TEXT_START_WITH'),
                                        Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                        Type.Literal('TEXT_ENDS_WITH'),
                                        Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                        Type.Literal('LIST_CONTAINS'),
                                        Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('NUMBER_IS_GREATER_THAN'),
                                        Type.Literal('NUMBER_IS_LESS_THAN'),
                                        Type.Literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('DATE_IS_BEFORE'),
                                        Type.Literal('DATE_IS_EQUAL'),
                                        Type.Literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('EXISTS'),
                                        Type.Literal('DOES_NOT_EXIST'),
                                        Type.Literal('BOOLEAN_IS_TRUE'),
                                        Type.Literal('BOOLEAN_IS_FALSE'),
                                        Type.Literal('LIST_IS_EMPTY'),
                                        Type.Literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: Type.Literal('CONDITION'),
                            branchName: Type.String(),
                          }),
                          Type.Object({
                            branchType: Type.Literal('FALLBACK'),
                            branchName: Type.String(),
                          }),
                        ]),
                      ),
                      executionType: Type.Union([
                        Type.Literal('EXECUTE_ALL_MATCH'),
                        Type.Literal('EXECUTE_FIRST_MATCH'),
                      ]),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('AI_ROUTER'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      text: Type.String(),
                      question: Type.String(),
                      branches: Type.Array(
                        Type.Union([
                          Type.Object({
                            branchType: Type.Literal('CONDITION'),
                            branchName: Type.String(),
                            description: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            branchType: Type.Literal('FALLBACK'),
                            branchName: Type.String(),
                            description: Type.Optional(Type.String()),
                          }),
                        ]),
                      ),
                      matchMode: Type.Optional(
                        Type.Union([Type.Literal('BEST_MATCH'), Type.Literal('ALL_MATCHES')]),
                      ),
                      minConfidence: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                      model: Type.Optional(Type.String()),
                    }),
                  }),
                ]),
              ]),
            }),
          },
          { description: 'Add Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('UPDATE_TRIGGER'),
            request: Type.Union([
              Type.Object({
                name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                valid: Type.Boolean(),
                displayName: Type.String(),
                nextAction: Type.Optional(Type.Any()),
                type: Type.Literal('EMPTY'),
                settings: Type.Any(),
              }),
              Type.Intersect([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  type: Type.Literal('PIECE_TRIGGER'),
                }),
                Type.Object({
                  settings: Type.Object({
                    propertySettings: Type.Record(
                      Type.String(),
                      Type.Object({
                        type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                        schema: Type.Optional(Type.Any()),
                      }),
                      { propertyNames: Type.String() },
                    ),
                    customLogoUrl: Type.Optional(Type.String()),
                    pieceName: Type.String(),
                    pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                    triggerName: Type.Optional(Type.String()),
                    input: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                  }),
                }),
              ]),
            ]),
          },
          { description: 'Update Trigger' },
        ),
        Type.Object(
          {
            type: Type.Literal('CHANGE_FOLDER'),
            request: Type.Object({
              folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            }),
          },
          { description: 'Change Folder' },
        ),
        Type.Object(
          {
            type: Type.Literal('DUPLICATE_ACTION'),
            request: Type.Object({ stepName: Type.String() }),
          },
          { description: 'Duplicate Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('DELETE_BRANCH'),
            request: Type.Object({ branchIndex: Type.Number(), stepName: Type.String() }),
          },
          { description: 'Delete Branch' },
        ),
        Type.Object(
          {
            type: Type.Literal('ADD_BRANCH'),
            request: Type.Object({
              branchIndex: Type.Number(),
              stepName: Type.String(),
              conditions: Type.Optional(
                Type.Array(
                  Type.Array(
                    Type.Union([
                      Type.Object({
                        firstValue: Type.String(),
                        secondValue: Type.String(),
                        caseSensitive: Type.Optional(Type.Boolean()),
                        operator: Type.Optional(
                          Type.Union([
                            Type.Literal('TEXT_CONTAINS'),
                            Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                            Type.Literal('TEXT_EXACTLY_MATCHES'),
                            Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                            Type.Literal('TEXT_START_WITH'),
                            Type.Literal('TEXT_DOES_NOT_START_WITH'),
                            Type.Literal('TEXT_ENDS_WITH'),
                            Type.Literal('TEXT_DOES_NOT_END_WITH'),
                            Type.Literal('LIST_CONTAINS'),
                            Type.Literal('LIST_DOES_NOT_CONTAIN'),
                          ]),
                        ),
                      }),
                      Type.Object({
                        firstValue: Type.String(),
                        secondValue: Type.String(),
                        operator: Type.Optional(
                          Type.Union([
                            Type.Literal('NUMBER_IS_GREATER_THAN'),
                            Type.Literal('NUMBER_IS_LESS_THAN'),
                            Type.Literal('NUMBER_IS_EQUAL_TO'),
                          ]),
                        ),
                      }),
                      Type.Object({
                        firstValue: Type.String(),
                        secondValue: Type.String(),
                        operator: Type.Optional(
                          Type.Union([
                            Type.Literal('DATE_IS_BEFORE'),
                            Type.Literal('DATE_IS_EQUAL'),
                            Type.Literal('DATE_IS_AFTER'),
                          ]),
                        ),
                      }),
                      Type.Object({
                        firstValue: Type.String(),
                        operator: Type.Optional(
                          Type.Union([
                            Type.Literal('EXISTS'),
                            Type.Literal('DOES_NOT_EXIST'),
                            Type.Literal('BOOLEAN_IS_TRUE'),
                            Type.Literal('BOOLEAN_IS_FALSE'),
                            Type.Literal('LIST_IS_EMPTY'),
                            Type.Literal('LIST_IS_NOT_EMPTY'),
                          ]),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
              description: Type.Optional(Type.String()),
              branchName: Type.String(),
            }),
          },
          { description: 'Add Branch' },
        ),
        Type.Object(
          {
            type: Type.Literal('DUPLICATE_BRANCH'),
            request: Type.Object({ branchIndex: Type.Number(), stepName: Type.String() }),
          },
          { description: 'Duplicate Branch' },
        ),
        Type.Object(
          {
            type: Type.Literal('SET_SKIP_ACTION'),
            request: Type.Object({ names: Type.Array(Type.String()), skip: Type.Boolean() }),
          },
          { description: 'Skip Action' },
        ),
        Type.Object(
          {
            type: Type.Literal('UPDATE_METADATA'),
            request: Type.Object({
              metadata: Type.Optional(
                Type.Union([
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                  Type.Null(),
                ]),
              ),
            }),
          },
          { description: 'Update Metadata' },
        ),
        Type.Object({
          type: Type.Literal('MOVE_BRANCH'),
          request: Type.Object({
            sourceBranchIndex: Type.Number(),
            targetBranchIndex: Type.Number(),
            stepName: Type.String(),
          }),
        }),
        Type.Object({
          type: Type.Literal('SAVE_SAMPLE_DATA'),
          request: Type.Object({
            stepName: Type.String(),
            payload: Type.Any(),
            type: Type.Union([Type.Literal('INPUT'), Type.Literal('OUTPUT')]),
          }),
        }),
        Type.Object(
          {
            type: Type.Literal('UPDATE_MINUTES_SAVED'),
            request: Type.Object({
              timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            }),
          },
          { description: 'Update Minutes Saved' },
        ),
        Type.Object(
          { type: Type.Literal('UPDATE_OWNER'), request: Type.Object({ ownerId: Type.String() }) },
          { description: 'Update Owner' },
        ),
        Type.Object(
          {
            type: Type.Literal('UPDATE_NOTE'),
            request: Type.Object({
              id: Type.String(),
              content: Type.String(),
              ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              color: Type.Union([
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('green'),
                Type.Literal('blue'),
                Type.Literal('purple'),
                Type.Literal('yellow'),
              ]),
              position: Type.Object({ x: Type.Number(), y: Type.Number() }),
              size: Type.Object({ width: Type.Number(), height: Type.Number() }),
            }),
          },
          { description: 'Update Note' },
        ),
        Type.Object(
          { type: Type.Literal('DELETE_NOTE'), request: Type.Object({ id: Type.String() }) },
          { description: 'Delete Note' },
        ),
        Type.Object(
          {
            type: Type.Literal('ADD_NOTE'),
            request: Type.Object({
              id: Type.String(),
              content: Type.String(),
              color: Type.Union([
                Type.Literal('orange'),
                Type.Literal('red'),
                Type.Literal('green'),
                Type.Literal('blue'),
                Type.Literal('purple'),
                Type.Literal('yellow'),
              ]),
              position: Type.Object({ x: Type.Number(), y: Type.Number() }),
              size: Type.Object({ width: Type.Number(), height: Type.Number() }),
            }),
          },
          { description: 'Add Note' },
        ),
        Type.Object(
          {
            type: Type.Literal('UPDATE_SAMPLE_DATA_INFO'),
            request: Type.Object({
              stepName: Type.String(),
              sampleDataSettings: Type.Optional(
                Type.Union([
                  Type.Object({
                    sampleDataFileId: Type.Optional(Type.String()),
                    sampleDataInputFileId: Type.Optional(Type.String()),
                  }),
                  Type.Null(),
                ]),
              ),
            }),
          },
          { description: 'Update Sample Data Info' },
        ),
      ]),
      reason: Type.Optional(Type.String()),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.updatedInput' },
)

export type FlowUpdatedInput = Static<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.deleted'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      flowVersion: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        flowId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.deletedInput' },
)

export type FlowDeletedInput = Static<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.published'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      flowVersion: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        flowId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.publishedInput' },
)

export type FlowPublishedInput = Static<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.activated'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      flowVersion: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        flowId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.activatedInput' },
)

export type FlowActivatedInput = Static<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.deactivated'),
    data: Type.Object({
      flow: Type.Object({
        id: Type.String(),
        externalId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      flowVersion: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        flowId: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(
        Type.Object({
          displayName: Type.String(),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.deactivatedInput' },
)

export type FlowDeactivatedInput = Static<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('connection.upserted'),
    data: Type.Object({
      connection: Type.Object({
        displayName: Type.String(),
        externalId: Type.String(),
        pieceName: Type.String(),
        status: Type.String(),
        type: Type.String(),
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'connection.upsertedInput' },
)

export type ConnectionUpsertedInput = Static<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('connection.deleted'),
    data: Type.Object({
      connection: Type.Object({
        displayName: Type.String(),
        externalId: Type.String(),
        pieceName: Type.String(),
        status: Type.String(),
        type: Type.String(),
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'connection.deletedInput' },
)

export type ConnectionDeletedInput = Static<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.created'),
    data: Type.Object({
      folder: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'folder.createdInput' },
)

export type FolderCreatedInput = Static<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.updated'),
    data: Type.Object({
      folder: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'folder.updatedInput' },
)

export type FolderUpdatedInput = Static<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.deleted'),
    data: Type.Object({
      folder: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'folder.deletedInput' },
)

export type FolderDeletedInput = Static<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.started'),
    data: Type.Object({
      flowRun: Type.Object({
        id: Type.String(),
        startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(Type.Number()),
        triggeredBy: Type.Optional(Type.String()),
        environment: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        flowDisplayName: Type.Optional(Type.String()),
        status: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'flow.run.startedInput' },
)

export type FlowRunStartedInput = Static<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.finished'),
    data: Type.Object({
      flowRun: Type.Object({
        id: Type.String(),
        startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(Type.Number()),
        triggeredBy: Type.Optional(Type.String()),
        environment: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        flowDisplayName: Type.Optional(Type.String()),
        status: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'flow.run.finishedInput' },
)

export type FlowRunFinishedInput = Static<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.retried'),
    data: Type.Object({
      flowRun: Type.Object({
        id: Type.String(),
        startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(Type.Number()),
        triggeredBy: Type.Optional(Type.String()),
        environment: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        flowDisplayName: Type.Optional(Type.String()),
        status: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'flow.run.retriedInput' },
)

export type FlowRunRetriedInput = Static<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.action.executed'),
    data: Type.Object({
      source: Type.Union([
        Type.Literal('CHAT'),
        Type.Literal('FLOW_STEP'),
        Type.Literal('AGENT'),
        Type.Literal('AGENT_BUILDER'),
      ]),
      conversation: Type.Optional(
        Type.Object({
          id: Type.String(),
          source: Type.Union([
            Type.Literal('CHAT'),
            Type.Literal('FLOW_STEP'),
            Type.Literal('AGENT'),
            Type.Literal('AGENT_BUILDER'),
          ]),
        }),
      ),
      agent: Type.Optional(
        Type.Object({ id: Type.String(), displayName: Type.Optional(Type.String()) }),
      ),
      flow: Type.Optional(Type.Object({ id: Type.String(), runId: Type.String() })),
      action: Type.Union([
        Type.Object({
          kind: Type.Literal('PIECE'),
          pieceName: Type.String(),
          pieceDisplayName: Type.String(),
          actionName: Type.String(),
          displayName: Type.String(),
        }),
        Type.Object({
          kind: Type.Literal('FLOW'),
          flowId: Type.String(),
          displayName: Type.String(),
        }),
      ]),
      outcome: Type.Optional(Type.Union([Type.Literal('SUCCEEDED'), Type.Literal('FAILED')])),
      connection: Type.Optional(
        Type.Object({ externalId: Type.String(), label: Type.Optional(Type.String()) }),
      ),
    }),
  },
  { ref: 'agent.action.executedInput' },
)

export type AgentActionExecutedInput = Static<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.signed.up'),
    data: Type.Object({
      source: Type.Optional(
        Type.Union([Type.Literal('credentials'), Type.Literal('sso'), Type.Literal('managed')]),
      ),
      method: Type.Optional(
        Type.Union([
          Type.Literal('EMAIL'),
          Type.Literal('GOOGLE'),
          Type.Literal('SAML'),
          Type.Literal('JWT'),
        ]),
      ),
      user: Type.Optional(
        Type.Object({
          email: Type.String(),
          id: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
        }),
      ),
    }),
  },
  { ref: 'user.signed.upInput' },
)

export type UserSignedUpInput = Static<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.signed.in'),
    data: Type.Object({
      user: Type.Optional(
        Type.Object({
          email: Type.String(),
          id: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
        }),
      ),
      method: Type.Optional(
        Type.Union([
          Type.Literal('EMAIL'),
          Type.Literal('GOOGLE'),
          Type.Literal('SAML'),
          Type.Literal('JWT'),
        ]),
      ),
    }),
  },
  { ref: 'user.signed.inInput' },
)

export type UserSignedInInput = Static<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.password.reset'),
    data: Type.Object({
      user: Type.Optional(
        Type.Object({
          email: Type.String(),
          id: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
        }),
      ),
    }),
  },
  { ref: 'user.password.resetInput' },
)

export type UserPasswordResetInput = Static<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.sent'),
    data: Type.Object({
      invitation: Type.Object({
        id: Type.String(),
        email: Type.String(),
        type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
        platformRole: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
            Type.Null(),
          ]),
        ),
        projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
      projectRole: Type.Optional(
        Type.Union([Type.Object({ id: Type.String(), name: Type.String() }), Type.Null()]),
      ),
    }),
  },
  { ref: 'user.invitation.sentInput' },
)

export type UserInvitationSentInput = Static<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.accepted'),
    data: Type.Object({
      invitation: Type.Object({
        id: Type.String(),
        email: Type.String(),
        type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
        platformRole: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
            Type.Null(),
          ]),
        ),
        projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
      projectRole: Type.Optional(
        Type.Union([Type.Object({ id: Type.String(), name: Type.String() }), Type.Null()]),
      ),
    }),
  },
  { ref: 'user.invitation.acceptedInput' },
)

export type UserInvitationAcceptedInput = Static<typeof UserInvitationAcceptedInputSchema>

export const UserInvitationDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.deleted'),
    data: Type.Object({
      invitation: Type.Object({
        id: Type.String(),
        email: Type.String(),
        type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
        platformRole: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
            Type.Null(),
          ]),
        ),
        projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
      projectRole: Type.Optional(
        Type.Union([Type.Object({ id: Type.String(), name: Type.String() }), Type.Null()]),
      ),
    }),
  },
  { ref: 'user.invitation.deletedInput' },
)

export type UserInvitationDeletedInput = Static<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.email.verified'),
    data: Type.Object({
      user: Type.Optional(
        Type.Object({
          email: Type.String(),
          id: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
        }),
      ),
    }),
  },
  { ref: 'user.email.verifiedInput' },
)

export type UserEmailVerifiedInput = Static<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Union([Type.Literal('signing.key.created')]),
    data: Type.Object({
      signingKey: Type.Object({
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
        displayName: Type.String(),
      }),
    }),
  },
  { ref: 'signing.key.createdInput' },
)

export type SigningKeyCreatedInput = Static<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Union([
      Type.Literal('project.role.created'),
      Type.Literal('project.role.updated'),
      Type.Literal('project.role.deleted'),
    ]),
    data: Type.Object({
      projectRole: Type.Object({
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
        name: Type.String(),
        permissions: Type.Array(Type.String()),
        platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    }),
  },
  { ref: 'project.role.createdInput' },
)

export type ProjectRoleCreatedInput = Static<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.release.created'),
    data: Type.Object({
      release: Type.Object({
        name: Type.String(),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.String(),
        projectId: Type.String(),
        importedByUser: Type.Optional(
          Type.Object({
            id: Type.String(),
            email: Type.String(),
            firstName: Type.String(),
            status: Type.String(),
            externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            platformRole: Type.String(),
            lastName: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            lastActiveDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
        ),
      }),
    }),
  },
  { ref: 'project.release.createdInput' },
)

export type ProjectReleaseCreatedInput = Static<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    name: Type.String(),
    type: Type.Union([Type.Literal('OFFICIAL'), Type.Literal('SHARED'), Type.Literal('CUSTOM')]),
    summary: Type.String(),
    description: Type.String(),
    tags: Type.Array(
      Type.Object({
        title: Type.String(),
        color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
        icon: Type.Optional(Type.String()),
      }),
    ),
    blogUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    author: Type.String(),
    categories: Type.Array(Type.String()),
    pieces: Type.Array(Type.String()),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    flows: Type.Optional(
      Type.Array(
        Type.Object({
          displayName: Type.String(),
          trigger: Type.Union([
            Type.Object({
              name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
              valid: Type.Boolean(),
              displayName: Type.String(),
              nextAction: Type.Optional(Type.Any()),
              lastUpdatedDate: Type.String(),
              type: Type.Literal('PIECE_TRIGGER'),
              settings: Type.Object({
                sampleData: Type.Optional(
                  Type.Object({
                    sampleDataFileId: Type.Optional(Type.String()),
                    sampleDataInputFileId: Type.Optional(Type.String()),
                    lastTestDate: Type.Optional(Type.String()),
                  }),
                ),
                propertySettings: Type.Record(
                  Type.String(),
                  Type.Object({
                    type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                    schema: Type.Optional(Type.Any()),
                  }),
                  { propertyNames: Type.String() },
                ),
                customLogoUrl: Type.Optional(Type.String()),
                pieceName: Type.String(),
                pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                triggerName: Type.Optional(Type.String()),
                input: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              }),
            }),
            Type.Object({
              name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
              valid: Type.Boolean(),
              displayName: Type.String(),
              nextAction: Type.Optional(Type.Any()),
              lastUpdatedDate: Type.String(),
              type: Type.Literal('EMPTY'),
              settings: Type.Any(),
            }),
          ]),
          valid: Type.Boolean(),
          schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          description: Type.Optional(Type.String()),
          notes: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                content: Type.String(),
                ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                color: Type.Union([
                  Type.Literal('orange'),
                  Type.Literal('red'),
                  Type.Literal('green'),
                  Type.Literal('blue'),
                  Type.Literal('purple'),
                  Type.Literal('yellow'),
                ]),
                position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                size: Type.Object({ width: Type.Number(), height: Type.Number() }),
                createdAt: Type.String(),
                updatedAt: Type.String(),
              }),
            ),
          ),
        }),
      ),
    ),
    tables: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String(),
          externalId: Type.String(),
          fields: Type.Array(
            Type.Object({
              name: Type.String(),
              type: Type.String(),
              data: Type.Optional(
                Type.Union([
                  Type.Object({ options: Type.Array(Type.Object({ value: Type.String() })) }),
                  Type.Null(),
                ]),
              ),
              externalId: Type.String(),
            }),
          ),
          status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          trigger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          data: Type.Optional(
            Type.Union([
              Type.Object({
                type: Type.Literal('CSV'),
                rows: Type.Array(
                  Type.Array(Type.Object({ fieldId: Type.String(), value: Type.String() })),
                ),
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    status: Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')]),
  },
  { ref: 'templateInput' },
)

export type TemplateInput = Static<typeof TemplateInputSchema>

export const FolderInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    displayName: Type.String(),
    displayOrder: Type.Number(),
  },
  { ref: 'folderInput' },
)

export type FolderInput = Static<typeof FolderInputSchema>

export const UserInputSchema = Type.Object(
  {
    id: Type.String(),
    email: Type.String(),
    firstName: Type.String(),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')]),
    externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platformRole: Type.Union([
      Type.Literal('ADMIN'),
      Type.Literal('MEMBER'),
      Type.Literal('OPERATOR'),
    ]),
    lastName: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    lastActiveDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'userInput' },
)

export type UserInput = Static<typeof UserInputSchema>

export const UserInvitationInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    email: Type.String(),
    status: Type.Union([Type.Literal('PENDING'), Type.Literal('ACCEPTED')]),
    type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
    platformId: Type.String(),
    platformRole: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
        Type.Null(),
      ]),
    ),
    projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    projectRoleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    projectRole: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.String(),
          created: Type.String(),
          updated: Type.String(),
          name: Type.String(),
          permissions: Type.Array(Type.String()),
          platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          type: Type.String(),
          userCount: Type.Optional(Type.Number()),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'user-invitationInput' },
)

export type UserInvitationInput = Static<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    userId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    projectId: Type.String(),
    projectRoleId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  },
  { ref: 'project-memberInput' },
)

export type ProjectMemberInput = Static<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    ownerId: Type.String(),
    displayName: Type.String(),
    platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    maxConcurrentJobs: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    type: Type.Union([Type.Literal('TEAM'), Type.Literal('PERSONAL')]),
    icon: Type.Object({
      color: Type.Union([
        Type.Literal('RED'),
        Type.Literal('BLUE'),
        Type.Literal('YELLOW'),
        Type.Literal('PURPLE'),
        Type.Literal('GREEN'),
        Type.Literal('PINK'),
        Type.Literal('VIOLET'),
        Type.Literal('ORANGE'),
        Type.Literal('DARK_GREEN'),
        Type.Literal('CYAN'),
        Type.Literal('LAVENDER'),
        Type.Literal('DEEP_ORANGE'),
      ]),
    }),
    externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releasesEnabled: Type.Boolean(),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    poolId: Type.Optional(Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()])),
    plan: Type.Object({
      id: Type.String(),
      created: Type.String(),
      updated: Type.String(),
      projectId: Type.String(),
      locked: Type.Optional(Type.Boolean({ default: false })),
      name: Type.String(),
      piecesFilterType: Type.Union([Type.Literal('NONE'), Type.Literal('ALLOWED')]),
      pieces: Type.Array(Type.String()),
    }),
    analytics: Type.Object({
      totalUsers: Type.Number(),
      activeUsers: Type.Number(),
      totalFlows: Type.Number(),
      activeFlows: Type.Number(),
    }),
  },
  { ref: 'projectInput' },
)

export type ProjectInput = Static<typeof ProjectInputSchema>

export const FlowInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    externalId: Type.String(),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    publishedVersionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    operationStatus: Type.Union([
      Type.Literal('NONE'),
      Type.Literal('DELETING'),
      Type.Literal('ENABLING'),
      Type.Literal('DISABLING'),
    ]),
    timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'flowInput' },
)

export type FlowInput = Static<typeof FlowInputSchema>

export const FlowRunInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    flowId: Type.String(),
    parentRunId: Type.Optional(Type.String()),
    failParentOnFailure: Type.Boolean(),
    triggeredBy: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    flowVersionId: Type.String(),
    flowVersion: Type.Optional(Type.Object({ displayName: Type.Optional(Type.String()) })),
    logsFileId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Union([
      Type.Literal('FAILED'),
      Type.Literal('QUOTA_EXCEEDED'),
      Type.Literal('INTERNAL_ERROR'),
      Type.Literal('PAUSED'),
      Type.Literal('QUEUED'),
      Type.Literal('RUNNING'),
      Type.Literal('SUCCEEDED'),
      Type.Literal('MEMORY_LIMIT_EXCEEDED'),
      Type.Literal('TIMEOUT'),
      Type.Literal('CANCELED'),
      Type.Literal('LOG_SIZE_EXCEEDED'),
    ]),
    startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environment: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('TESTING')]),
    steps: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    failedStep: Type.Optional(Type.Object({ name: Type.String(), displayName: Type.String() })),
    stepNameToTest: Type.Optional(Type.String()),
    archivedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stepsCount: Type.Optional(Type.Number()),
  },
  { ref: 'flow-runInput' },
)

export type FlowRunInput = Static<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    externalId: Type.String(),
    displayName: Type.String(),
    type: Type.Union([
      Type.Literal('OAUTH2'),
      Type.Literal('PLATFORM_OAUTH2'),
      Type.Literal('CLOUD_OAUTH2'),
      Type.Literal('SECRET_TEXT'),
      Type.Literal('BASIC_AUTH'),
      Type.Literal('CUSTOM_AUTH'),
      Type.Literal('NO_AUTH'),
    ]),
    pieceName: Type.String(),
    projectIds: Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')]),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([UserInputSchema, Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    flowIds: Type.Optional(
      Type.Union([Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })), Type.Null()]),
    ),
    pieceVersion: Type.String(),
    preSelectForNewProjects: Type.Boolean(),
    usingSecretManager: Type.Boolean(),
  },
  { ref: 'app-connectionInput' },
)

export type AppConnectionInput = Static<typeof AppConnectionInputSchema>

export const PieceInputSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.String(),
    displayName: Type.String(),
    logoUrl: Type.String(),
    description: Type.String(),
    authors: Type.Array(Type.String()),
    platformId: Type.Optional(Type.String()),
    directoryPath: Type.Optional(Type.String()),
    auth: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Object({
            displayName: Type.String(),
            description: Type.Optional(Type.String()),
            username: Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
            }),
            password: Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
            }),
            type: Type.Literal('BASIC_AUTH'),
            required: Type.Boolean(),
            defaultValue: Type.Optional(Type.Any()),
          }),
          Type.Object({
            displayName: Type.String(),
            description: Type.Optional(Type.String()),
            props: Type.Record(
              Type.String(),
              Type.Union([
                Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                  type: Type.Literal('SHORT_TEXT'),
                  required: Type.Boolean(),
                  defaultValue: Type.Optional(Type.Any()),
                }),
                Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                  type: Type.Literal('LONG_TEXT'),
                  required: Type.Boolean(),
                  defaultValue: Type.Optional(Type.Any()),
                }),
                Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                  type: Type.Literal('NUMBER'),
                  required: Type.Boolean(),
                  defaultValue: Type.Optional(Type.Any()),
                }),
                Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                  type: Type.Literal('CHECKBOX'),
                  required: Type.Boolean(),
                  defaultValue: Type.Optional(Type.Any()),
                }),
                Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                  options: Type.Object({
                    disabled: Type.Optional(Type.Boolean()),
                    placeholder: Type.Optional(Type.String()),
                    options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                  }),
                  type: Type.Literal('STATIC_DROPDOWN'),
                  required: Type.Boolean(),
                  defaultValue: Type.Optional(Type.Any()),
                }),
              ]),
              { propertyNames: Type.String() },
            ),
            type: Type.Literal('CUSTOM_AUTH'),
            required: Type.Boolean(),
            defaultValue: Type.Optional(Type.Any()),
          }),
          Type.Object({
            displayName: Type.String(),
            description: Type.Optional(Type.String()),
            props: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SHORT_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SECRET_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object({
                      disabled: Type.Optional(Type.Boolean()),
                      placeholder: Type.Optional(Type.String()),
                      options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                    }),
                    type: Type.Literal('STATIC_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                ]),
                { propertyNames: Type.String() },
              ),
            ),
            authUrl: Type.String(),
            tokenUrl: Type.String(),
            scope: Type.Array(Type.String()),
            prompt: Type.Optional(
              Type.Union([
                Type.Literal('none'),
                Type.Literal('consent'),
                Type.Literal('login'),
                Type.Literal('omit'),
              ]),
            ),
            pkce: Type.Optional(Type.Boolean()),
            pkceMethod: Type.Optional(Type.Union([Type.Literal('plain'), Type.Literal('S256')])),
            authorizationMethod: Type.Optional(
              Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
            ),
            grantType: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('authorization_code'),
                  Type.Literal('client_credentials'),
                ]),
                Type.Literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: Type.Optional(
              Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
            ),
            type: Type.Literal('OAUTH2'),
            required: Type.Boolean(),
            defaultValue: Type.Optional(Type.Any()),
          }),
          Type.Object({
            displayName: Type.String(),
            description: Type.Optional(Type.String()),
            type: Type.Literal('SECRET_TEXT'),
            required: Type.Boolean(),
            defaultValue: Type.Optional(Type.Any()),
          }),
        ]),
        Type.Array(
          Type.Union([
            Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              username: Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
              }),
              password: Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
              }),
              type: Type.Literal('BASIC_AUTH'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            }),
            Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              props: Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SHORT_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('LONG_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('NUMBER'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('CHECKBOX'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                  Type.Object({
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object({
                      disabled: Type.Optional(Type.Boolean()),
                      placeholder: Type.Optional(Type.String()),
                      options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                    }),
                    type: Type.Literal('STATIC_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  }),
                ]),
                { propertyNames: Type.String() },
              ),
              type: Type.Literal('CUSTOM_AUTH'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            }),
            Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              props: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SECRET_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                  ]),
                  { propertyNames: Type.String() },
                ),
              ),
              authUrl: Type.String(),
              tokenUrl: Type.String(),
              scope: Type.Array(Type.String()),
              prompt: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('consent'),
                  Type.Literal('login'),
                  Type.Literal('omit'),
                ]),
              ),
              pkce: Type.Optional(Type.Boolean()),
              pkceMethod: Type.Optional(Type.Union([Type.Literal('plain'), Type.Literal('S256')])),
              authorizationMethod: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              grantType: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('authorization_code'),
                    Type.Literal('client_credentials'),
                  ]),
                  Type.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: Type.Optional(
                Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('OAUTH2'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            }),
            Type.Object({
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              type: Type.Literal('SECRET_TEXT'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            }),
          ]),
        ),
      ]),
    ),
    version: Type.String(),
    categories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ARTIFICIAL_INTELLIGENCE'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMMERCE'),
          Type.Literal('CORE'),
          Type.Literal('UNIVERSAL_AI'),
          Type.Literal('FLOW_CONTROL'),
          Type.Literal('BUSINESS_INTELLIGENCE'),
          Type.Literal('ACCOUNTING'),
          Type.Literal('PRODUCTIVITY'),
          Type.Literal('CONTENT_AND_FILES'),
          Type.Literal('DEVELOPER_TOOLS'),
          Type.Literal('CUSTOMER_SUPPORT'),
          Type.Literal('FORMS_AND_SURVEYS'),
          Type.Literal('HUMAN_RESOURCES'),
          Type.Literal('PAYMENT_PROCESSING'),
          Type.Literal('MARKETING'),
          Type.Literal('SALES_AND_CRM'),
        ]),
      ),
    ),
    minimumSupportedRelease: Type.Optional(Type.String()),
    maximumSupportedRelease: Type.Optional(Type.String()),
    i18n: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
        { propertyNames: Type.String() },
      ),
    ),
    actions: Type.Record(
      Type.String(),
      Type.Object({
        name: Type.String(),
        displayName: Type.String(),
        description: Type.String(),
        props: Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('SHORT_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('LONG_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('MARKDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('CHECKBOX'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                options: Type.Object({
                  disabled: Type.Optional(Type.Boolean()),
                  placeholder: Type.Optional(Type.String()),
                  options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                }),
                type: Type.Literal('STATIC_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                options: Type.Object({
                  disabled: Type.Optional(Type.Boolean()),
                  placeholder: Type.Optional(Type.String()),
                  options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                }),
                type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
                refreshers: Type.Array(Type.String()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
                refreshers: Type.Array(Type.String()),
              }),
              Type.Object({
                refreshers: Type.Array(Type.String()),
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DYNAMIC'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('NUMBER'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                properties: Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('LONG_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                      refreshers: Type.Array(Type.String()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('CHECKBOX'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('NUMBER'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('FILE'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('DATE_TIME'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                  ]),
                  { propertyNames: Type.String() },
                ),
                type: Type.Literal('ARRAY'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('OBJECT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('JSON'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DATE_TIME'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('FILE'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('COLOR'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
            ]),
            Type.Union([
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                username: Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                }),
                password: Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                }),
                type: Type.Literal('BASIC_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('LONG_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('NUMBER'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('CHECKBOX'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                  ]),
                  { propertyNames: Type.String() },
                ),
                type: Type.Literal('CUSTOM_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SHORT_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SECRET_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        options: Type.Object({
                          disabled: Type.Optional(Type.Boolean()),
                          placeholder: Type.Optional(Type.String()),
                          options: Type.Array(
                            Type.Object({ label: Type.String(), value: Type.Any() }),
                          ),
                        }),
                        type: Type.Literal('STATIC_DROPDOWN'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                    ]),
                    { propertyNames: Type.String() },
                  ),
                ),
                authUrl: Type.String(),
                tokenUrl: Type.String(),
                scope: Type.Array(Type.String()),
                prompt: Type.Optional(
                  Type.Union([
                    Type.Literal('none'),
                    Type.Literal('consent'),
                    Type.Literal('login'),
                    Type.Literal('omit'),
                  ]),
                ),
                pkce: Type.Optional(Type.Boolean()),
                pkceMethod: Type.Optional(
                  Type.Union([Type.Literal('plain'), Type.Literal('S256')]),
                ),
                authorizationMethod: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                grantType: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('authorization_code'),
                      Type.Literal('client_credentials'),
                    ]),
                    Type.Literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: Type.Optional(
                  Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                ),
                type: Type.Literal('OAUTH2'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('SECRET_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
            ]),
          ]),
          { propertyNames: Type.String() },
        ),
        requireAuth: Type.Boolean(),
        errorHandlingOptions: Type.Optional(
          Type.Object({
            retryOnFailure: Type.Object({
              defaultValue: Type.Optional(Type.Boolean()),
              hide: Type.Optional(Type.Boolean()),
            }),
            continueOnFailure: Type.Object({
              defaultValue: Type.Optional(Type.Boolean()),
              hide: Type.Optional(Type.Boolean()),
            }),
          }),
        ),
      }),
      { propertyNames: Type.String() },
    ),
    triggers: Type.Record(
      Type.String(),
      Type.Object({
        name: Type.String(),
        displayName: Type.String(),
        description: Type.String(),
        props: Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('SHORT_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('LONG_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('MARKDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('CHECKBOX'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                options: Type.Object({
                  disabled: Type.Optional(Type.Boolean()),
                  placeholder: Type.Optional(Type.String()),
                  options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                }),
                type: Type.Literal('STATIC_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                options: Type.Object({
                  disabled: Type.Optional(Type.Boolean()),
                  placeholder: Type.Optional(Type.String()),
                  options: Type.Array(Type.Object({ label: Type.String(), value: Type.Any() })),
                }),
                type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
                refreshers: Type.Array(Type.String()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
                refreshers: Type.Array(Type.String()),
              }),
              Type.Object({
                refreshers: Type.Array(Type.String()),
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DYNAMIC'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('NUMBER'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                properties: Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('LONG_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                      refreshers: Type.Array(Type.String()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('CHECKBOX'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('NUMBER'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('FILE'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('DATE_TIME'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                  ]),
                  { propertyNames: Type.String() },
                ),
                type: Type.Literal('ARRAY'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('OBJECT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('JSON'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('DATE_TIME'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('FILE'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('COLOR'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
            ]),
            Type.Union([
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                username: Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                }),
                password: Type.Object({
                  displayName: Type.String(),
                  description: Type.Optional(Type.String()),
                }),
                type: Type.Literal('BASIC_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('LONG_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('NUMBER'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('CHECKBOX'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object({
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object({ label: Type.String(), value: Type.Any() }),
                        ),
                      }),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    }),
                  ]),
                  { propertyNames: Type.String() },
                ),
                type: Type.Literal('CUSTOM_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SHORT_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SECRET_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                      Type.Object({
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        options: Type.Object({
                          disabled: Type.Optional(Type.Boolean()),
                          placeholder: Type.Optional(Type.String()),
                          options: Type.Array(
                            Type.Object({ label: Type.String(), value: Type.Any() }),
                          ),
                        }),
                        type: Type.Literal('STATIC_DROPDOWN'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      }),
                    ]),
                    { propertyNames: Type.String() },
                  ),
                ),
                authUrl: Type.String(),
                tokenUrl: Type.String(),
                scope: Type.Array(Type.String()),
                prompt: Type.Optional(
                  Type.Union([
                    Type.Literal('none'),
                    Type.Literal('consent'),
                    Type.Literal('login'),
                    Type.Literal('omit'),
                  ]),
                ),
                pkce: Type.Optional(Type.Boolean()),
                pkceMethod: Type.Optional(
                  Type.Union([Type.Literal('plain'), Type.Literal('S256')]),
                ),
                authorizationMethod: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                grantType: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('authorization_code'),
                      Type.Literal('client_credentials'),
                    ]),
                    Type.Literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: Type.Optional(
                  Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                ),
                type: Type.Literal('OAUTH2'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
              Type.Object({
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('SECRET_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              }),
            ]),
          ]),
          { propertyNames: Type.String() },
        ),
        errorHandlingOptions: Type.Optional(
          Type.Object({
            retryOnFailure: Type.Object({
              defaultValue: Type.Optional(Type.Boolean()),
              hide: Type.Optional(Type.Boolean()),
            }),
            continueOnFailure: Type.Object({
              defaultValue: Type.Optional(Type.Boolean()),
              hide: Type.Optional(Type.Boolean()),
            }),
          }),
        ),
        type: Type.Union([
          Type.Literal('POLLING'),
          Type.Literal('WEBHOOK'),
          Type.Literal('APP_WEBHOOK'),
          Type.Literal('MANUAL'),
        ]),
        sampleData: Type.Any(),
        handshakeConfiguration: Type.Optional(Type.Any()),
        renewConfiguration: Type.Optional(
          Type.Union([
            Type.Object({ strategy: Type.Literal('CRON'), cronExpression: Type.String() }),
            Type.Object({ strategy: Type.Literal('NONE') }),
          ]),
        ),
        testStrategy: Type.Union([Type.Literal('SIMULATION'), Type.Literal('TEST_FUNCTION')]),
      }),
      { propertyNames: Type.String() },
    ),
  },
  { ref: 'pieceInput' },
)

export type PieceInput = Static<typeof PieceInputSchema>

export const GitRepoInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    remoteUrl: Type.String(),
    branch: Type.String(),
    branchType: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('DEVELOPMENT')]),
    projectId: Type.String(),
    slug: Type.String(),
  },
  { ref: 'git-repoInput' },
)

export type GitRepoInput = Static<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fileId: Type.String(),
    type: Type.Union([Type.Literal('GIT'), Type.Literal('PROJECT'), Type.Literal('ROLLBACK')]),
    importedByUser: Type.Optional(UserInputSchema),
  },
  { ref: 'project-releaseInput' },
)

export type ProjectReleaseInput = Static<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = Type.Object(
  {
    allowedEmbedOrigins: Type.Array(Type.String({ format: 'uri', maxLength: 300 }), {
      minItems: 1,
      maxItems: 50,
    }),
  },
  { ref: 'embeddingInput' },
)

export type EmbeddingInput = Static<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.created'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.created', additionalProperties: false },
)

export type FlowCreated = Static<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.updated'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        flowVersion: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            flowId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        request: Type.Union([
          Type.Object(
            {
              type: Type.Literal('MOVE_ACTION'),
              request: Type.Object(
                {
                  name: Type.String(),
                  newParentStep: Type.String(),
                  stepLocationRelativeToNewParent: Type.Optional(
                    Type.Union([
                      Type.Literal('AFTER'),
                      Type.Literal('INSIDE_LOOP'),
                      Type.Literal('INSIDE_BATCH'),
                      Type.Literal('INSIDE_BRANCH'),
                      Type.Literal('INSIDE_ON_SUCCESS_BRANCH'),
                      Type.Literal('INSIDE_ON_FAILURE_BRANCH'),
                    ]),
                  ),
                  branchIndex: Type.Optional(Type.Number()),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Move Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('CHANGE_STATUS'),
              request: Type.Object(
                { status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Change Status' },
          ),
          Type.Object(
            {
              type: Type.Literal('LOCK_AND_PUBLISH'),
              request: Type.Object(
                {
                  status: Type.Optional(
                    Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Lock and Publish' },
          ),
          Type.Object(
            {
              type: Type.Literal('USE_AS_DRAFT'),
              request: Type.Object({ versionId: Type.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Copy as Draft' },
          ),
          Type.Object(
            {
              type: Type.Literal('LOCK_FLOW'),
              request: Type.Object({}, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Lock Flow' },
          ),
          Type.Object(
            {
              type: Type.Literal('IMPORT_FLOW'),
              request: Type.Object(
                {
                  displayName: Type.String(),
                  trigger: Type.Union([
                    Type.Object(
                      {
                        name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                        valid: Type.Boolean(),
                        displayName: Type.String(),
                        nextAction: Type.Optional(Type.Any()),
                        lastUpdatedDate: Type.String(),
                        type: Type.Literal('PIECE_TRIGGER'),
                        settings: Type.Object(
                          {
                            sampleData: Type.Optional(
                              Type.Object(
                                {
                                  sampleDataFileId: Type.Optional(Type.String()),
                                  sampleDataInputFileId: Type.Optional(Type.String()),
                                  lastTestDate: Type.Optional(Type.String()),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            propertySettings: Type.Record(
                              Type.String(),
                              Type.Object(
                                {
                                  type: Type.Union([
                                    Type.Literal('MANUAL'),
                                    Type.Literal('DYNAMIC'),
                                  ]),
                                  schema: Type.Optional(Type.Any()),
                                },
                                { additionalProperties: false },
                              ),
                              { propertyNames: Type.String() },
                            ),
                            customLogoUrl: Type.Optional(Type.String()),
                            pieceName: Type.String(),
                            pieceVersion: Type.String({
                              pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                            }),
                            triggerName: Type.Optional(Type.String()),
                            input: Type.Record(Type.String(), Type.Any(), {
                              propertyNames: Type.String(),
                            }),
                          },
                          { additionalProperties: false },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                        valid: Type.Boolean(),
                        displayName: Type.String(),
                        nextAction: Type.Optional(Type.Any()),
                        lastUpdatedDate: Type.String(),
                        type: Type.Literal('EMPTY'),
                        settings: Type.Any(),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  notes: Type.Optional(
                    Type.Union([
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            content: Type.String(),
                            ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            color: Type.Union([
                              Type.Literal('orange'),
                              Type.Literal('red'),
                              Type.Literal('green'),
                              Type.Literal('blue'),
                              Type.Literal('purple'),
                              Type.Literal('yellow'),
                            ]),
                            position: Type.Object(
                              { x: Type.Number(), y: Type.Number() },
                              { additionalProperties: false },
                            ),
                            size: Type.Object(
                              { width: Type.Number(), height: Type.Number() },
                              { additionalProperties: false },
                            ),
                            createdAt: Type.String(),
                            updatedAt: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      Type.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Import Flow' },
          ),
          Type.Object(
            {
              type: Type.Literal('CHANGE_NAME'),
              request: Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Change Name' },
          ),
          Type.Object(
            {
              type: Type.Literal('DELETE_ACTION'),
              request: Type.Object(
                { names: Type.Array(Type.String()) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Delete Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_ACTION'),
              request: Type.Union([
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('CODE'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          customLogoUrl: Type.Optional(Type.String()),
                          sourceCode: Type.Object(
                            { packageJson: Type.String(), code: Type.String() },
                            { additionalProperties: false },
                          ),
                          input: Type.Record(Type.String(), Type.Any(), {
                            propertyNames: Type.String(),
                          }),
                          errorHandlingOptions: Type.Optional(
                            Type.Object(
                              {
                                continueOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          useDeno: Type.Optional(Type.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('LOOP_ON_ITEMS'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        { customLogoUrl: Type.Optional(Type.String()), items: Type.String() },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('PROCESS_IN_BATCHES'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          customLogoUrl: Type.Optional(Type.String()),
                          items: Type.String(),
                          batchSize: Type.Optional(Type.Number({ default: 10 })),
                          timeoutSeconds: Type.Optional(Type.Number()),
                          errorHandlingOptions: Type.Optional(
                            Type.Object(
                              {
                                continueOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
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
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('PIECE'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          customLogoUrl: Type.Optional(Type.String()),
                          propertySettings: Type.Record(
                            Type.String(),
                            Type.Object(
                              {
                                type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                                schema: Type.Optional(Type.Any()),
                              },
                              { additionalProperties: false },
                            ),
                            { propertyNames: Type.String() },
                          ),
                          pieceName: Type.String(),
                          pieceVersion: Type.String({
                            pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                          }),
                          actionName: Type.Optional(Type.String()),
                          input: Type.Record(Type.String(), Type.Any(), {
                            propertyNames: Type.String(),
                          }),
                          errorHandlingOptions: Type.Optional(
                            Type.Object(
                              {
                                continueOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
                                    { additionalProperties: false },
                                  ),
                                ),
                                retryOnFailure: Type.Optional(
                                  Type.Object(
                                    { value: Type.Optional(Type.Boolean()) },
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
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('ROUTER'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          customLogoUrl: Type.Optional(Type.String()),
                          branches: Type.Array(
                            Type.Union([
                              Type.Object(
                                {
                                  conditions: Type.Array(
                                    Type.Array(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            firstValue: Type.String(),
                                            secondValue: Type.String(),
                                            caseSensitive: Type.Optional(Type.Boolean()),
                                            operator: Type.Optional(
                                              Type.Union([
                                                Type.Literal('TEXT_CONTAINS'),
                                                Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                                Type.Literal('TEXT_EXACTLY_MATCHES'),
                                                Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                                Type.Literal('TEXT_START_WITH'),
                                                Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                                Type.Literal('TEXT_ENDS_WITH'),
                                                Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                                Type.Literal('LIST_CONTAINS'),
                                                Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Object(
                                          {
                                            firstValue: Type.String(),
                                            secondValue: Type.String(),
                                            operator: Type.Optional(
                                              Type.Union([
                                                Type.Literal('NUMBER_IS_GREATER_THAN'),
                                                Type.Literal('NUMBER_IS_LESS_THAN'),
                                                Type.Literal('NUMBER_IS_EQUAL_TO'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Object(
                                          {
                                            firstValue: Type.String(),
                                            secondValue: Type.String(),
                                            operator: Type.Optional(
                                              Type.Union([
                                                Type.Literal('DATE_IS_BEFORE'),
                                                Type.Literal('DATE_IS_EQUAL'),
                                                Type.Literal('DATE_IS_AFTER'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Object(
                                          {
                                            firstValue: Type.String(),
                                            operator: Type.Optional(
                                              Type.Union([
                                                Type.Literal('EXISTS'),
                                                Type.Literal('DOES_NOT_EXIST'),
                                                Type.Literal('BOOLEAN_IS_TRUE'),
                                                Type.Literal('BOOLEAN_IS_FALSE'),
                                                Type.Literal('LIST_IS_EMPTY'),
                                                Type.Literal('LIST_IS_NOT_EMPTY'),
                                              ]),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ]),
                                    ),
                                  ),
                                  branchType: Type.Literal('CONDITION'),
                                  branchName: Type.String(),
                                },
                                { additionalProperties: false },
                              ),
                              Type.Object(
                                { branchType: Type.Literal('FALLBACK'), branchName: Type.String() },
                                { additionalProperties: false },
                              ),
                            ]),
                          ),
                          executionType: Type.Union([
                            Type.Literal('EXECUTE_ALL_MATCH'),
                            Type.Literal('EXECUTE_FIRST_MATCH'),
                          ]),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('AI_ROUTER'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          customLogoUrl: Type.Optional(Type.String()),
                          text: Type.String(),
                          question: Type.String(),
                          branches: Type.Array(
                            Type.Union([
                              Type.Object(
                                {
                                  branchType: Type.Literal('CONDITION'),
                                  branchName: Type.String(),
                                  description: Type.Optional(Type.String()),
                                },
                                { additionalProperties: false },
                              ),
                              Type.Object(
                                {
                                  branchType: Type.Literal('FALLBACK'),
                                  branchName: Type.String(),
                                  description: Type.Optional(Type.String()),
                                },
                                { additionalProperties: false },
                              ),
                            ]),
                          ),
                          matchMode: Type.Optional(
                            Type.Union([Type.Literal('BEST_MATCH'), Type.Literal('ALL_MATCHES')]),
                          ),
                          minConfidence: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          model: Type.Optional(Type.String()),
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
          Type.Object(
            {
              type: Type.Literal('ADD_ACTION'),
              request: Type.Object(
                {
                  parentStep: Type.String(),
                  stepLocationRelativeToParent: Type.Optional(
                    Type.Union([
                      Type.Literal('AFTER'),
                      Type.Literal('INSIDE_LOOP'),
                      Type.Literal('INSIDE_BATCH'),
                      Type.Literal('INSIDE_BRANCH'),
                      Type.Literal('INSIDE_ON_SUCCESS_BRANCH'),
                      Type.Literal('INSIDE_ON_FAILURE_BRANCH'),
                    ]),
                  ),
                  branchIndex: Type.Optional(Type.Number()),
                  action: Type.Union([
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('CODE'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            {
                              customLogoUrl: Type.Optional(Type.String()),
                              sourceCode: Type.Object(
                                { packageJson: Type.String(), code: Type.String() },
                                { additionalProperties: false },
                              ),
                              input: Type.Record(Type.String(), Type.Any(), {
                                propertyNames: Type.String(),
                              }),
                              errorHandlingOptions: Type.Optional(
                                Type.Object(
                                  {
                                    continueOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              useDeno: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('LOOP_ON_ITEMS'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            { customLogoUrl: Type.Optional(Type.String()), items: Type.String() },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('PROCESS_IN_BATCHES'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            {
                              customLogoUrl: Type.Optional(Type.String()),
                              items: Type.String(),
                              batchSize: Type.Optional(Type.Number({ default: 10 })),
                              timeoutSeconds: Type.Optional(Type.Number()),
                              errorHandlingOptions: Type.Optional(
                                Type.Object(
                                  {
                                    continueOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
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
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('PIECE'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            {
                              customLogoUrl: Type.Optional(Type.String()),
                              propertySettings: Type.Record(
                                Type.String(),
                                Type.Object(
                                  {
                                    type: Type.Union([
                                      Type.Literal('MANUAL'),
                                      Type.Literal('DYNAMIC'),
                                    ]),
                                    schema: Type.Optional(Type.Any()),
                                  },
                                  { additionalProperties: false },
                                ),
                                { propertyNames: Type.String() },
                              ),
                              pieceName: Type.String(),
                              pieceVersion: Type.String({
                                pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                              }),
                              actionName: Type.Optional(Type.String()),
                              input: Type.Record(Type.String(), Type.Any(), {
                                propertyNames: Type.String(),
                              }),
                              errorHandlingOptions: Type.Optional(
                                Type.Object(
                                  {
                                    continueOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    retryOnFailure: Type.Optional(
                                      Type.Object(
                                        { value: Type.Optional(Type.Boolean()) },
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
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('ROUTER'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            {
                              customLogoUrl: Type.Optional(Type.String()),
                              branches: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      conditions: Type.Array(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object(
                                              {
                                                firstValue: Type.String(),
                                                secondValue: Type.String(),
                                                caseSensitive: Type.Optional(Type.Boolean()),
                                                operator: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal('TEXT_CONTAINS'),
                                                    Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                                    Type.Literal('TEXT_EXACTLY_MATCHES'),
                                                    Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                                    Type.Literal('TEXT_START_WITH'),
                                                    Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                                    Type.Literal('TEXT_ENDS_WITH'),
                                                    Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                                    Type.Literal('LIST_CONTAINS'),
                                                    Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            Type.Object(
                                              {
                                                firstValue: Type.String(),
                                                secondValue: Type.String(),
                                                operator: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal('NUMBER_IS_GREATER_THAN'),
                                                    Type.Literal('NUMBER_IS_LESS_THAN'),
                                                    Type.Literal('NUMBER_IS_EQUAL_TO'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            Type.Object(
                                              {
                                                firstValue: Type.String(),
                                                secondValue: Type.String(),
                                                operator: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal('DATE_IS_BEFORE'),
                                                    Type.Literal('DATE_IS_EQUAL'),
                                                    Type.Literal('DATE_IS_AFTER'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            Type.Object(
                                              {
                                                firstValue: Type.String(),
                                                operator: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal('EXISTS'),
                                                    Type.Literal('DOES_NOT_EXIST'),
                                                    Type.Literal('BOOLEAN_IS_TRUE'),
                                                    Type.Literal('BOOLEAN_IS_FALSE'),
                                                    Type.Literal('LIST_IS_EMPTY'),
                                                    Type.Literal('LIST_IS_NOT_EMPTY'),
                                                  ]),
                                                ),
                                              },
                                              { additionalProperties: false },
                                            ),
                                          ]),
                                        ),
                                      ),
                                      branchType: Type.Literal('CONDITION'),
                                      branchName: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      branchType: Type.Literal('FALLBACK'),
                                      branchName: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              executionType: Type.Union([
                                Type.Literal('EXECUTE_ALL_MATCH'),
                                Type.Literal('EXECUTE_FIRST_MATCH'),
                              ]),
                            },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    Type.Intersect([
                      Type.Object(
                        {
                          name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                          valid: Type.Boolean(),
                          displayName: Type.String(),
                          skip: Type.Optional(Type.Boolean()),
                          type: Type.Literal('AI_ROUTER'),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          settings: Type.Object(
                            {
                              customLogoUrl: Type.Optional(Type.String()),
                              text: Type.String(),
                              question: Type.String(),
                              branches: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      branchType: Type.Literal('CONDITION'),
                                      branchName: Type.String(),
                                      description: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      branchType: Type.Literal('FALLBACK'),
                                      branchName: Type.String(),
                                      description: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              matchMode: Type.Optional(
                                Type.Union([
                                  Type.Literal('BEST_MATCH'),
                                  Type.Literal('ALL_MATCHES'),
                                ]),
                              ),
                              minConfidence: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                              model: Type.Optional(Type.String()),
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
          Type.Object(
            {
              type: Type.Literal('UPDATE_TRIGGER'),
              request: Type.Union([
                Type.Object(
                  {
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    type: Type.Literal('EMPTY'),
                    settings: Type.Any(),
                  },
                  { additionalProperties: false },
                ),
                Type.Intersect([
                  Type.Object(
                    {
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      nextAction: Type.Optional(Type.Any()),
                      type: Type.Literal('PIECE_TRIGGER'),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      settings: Type.Object(
                        {
                          propertySettings: Type.Record(
                            Type.String(),
                            Type.Object(
                              {
                                type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                                schema: Type.Optional(Type.Any()),
                              },
                              { additionalProperties: false },
                            ),
                            { propertyNames: Type.String() },
                          ),
                          customLogoUrl: Type.Optional(Type.String()),
                          pieceName: Type.String(),
                          pieceVersion: Type.String({
                            pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                          }),
                          triggerName: Type.Optional(Type.String()),
                          input: Type.Record(Type.String(), Type.Any(), {
                            propertyNames: Type.String(),
                          }),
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
          Type.Object(
            {
              type: Type.Literal('CHANGE_FOLDER'),
              request: Type.Object(
                { folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Change Folder' },
          ),
          Type.Object(
            {
              type: Type.Literal('DUPLICATE_ACTION'),
              request: Type.Object({ stepName: Type.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Duplicate Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('DELETE_BRANCH'),
              request: Type.Object(
                { branchIndex: Type.Number(), stepName: Type.String() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Delete Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('ADD_BRANCH'),
              request: Type.Object(
                {
                  branchIndex: Type.Number(),
                  stepName: Type.String(),
                  conditions: Type.Optional(
                    Type.Array(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              firstValue: Type.String(),
                              secondValue: Type.String(),
                              caseSensitive: Type.Optional(Type.Boolean()),
                              operator: Type.Optional(
                                Type.Union([
                                  Type.Literal('TEXT_CONTAINS'),
                                  Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                  Type.Literal('TEXT_EXACTLY_MATCHES'),
                                  Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                  Type.Literal('TEXT_START_WITH'),
                                  Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                  Type.Literal('TEXT_ENDS_WITH'),
                                  Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                  Type.Literal('LIST_CONTAINS'),
                                  Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              firstValue: Type.String(),
                              secondValue: Type.String(),
                              operator: Type.Optional(
                                Type.Union([
                                  Type.Literal('NUMBER_IS_GREATER_THAN'),
                                  Type.Literal('NUMBER_IS_LESS_THAN'),
                                  Type.Literal('NUMBER_IS_EQUAL_TO'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              firstValue: Type.String(),
                              secondValue: Type.String(),
                              operator: Type.Optional(
                                Type.Union([
                                  Type.Literal('DATE_IS_BEFORE'),
                                  Type.Literal('DATE_IS_EQUAL'),
                                  Type.Literal('DATE_IS_AFTER'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              firstValue: Type.String(),
                              operator: Type.Optional(
                                Type.Union([
                                  Type.Literal('EXISTS'),
                                  Type.Literal('DOES_NOT_EXIST'),
                                  Type.Literal('BOOLEAN_IS_TRUE'),
                                  Type.Literal('BOOLEAN_IS_FALSE'),
                                  Type.Literal('LIST_IS_EMPTY'),
                                  Type.Literal('LIST_IS_NOT_EMPTY'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      ),
                    ),
                  ),
                  description: Type.Optional(Type.String()),
                  branchName: Type.String(),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Add Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('DUPLICATE_BRANCH'),
              request: Type.Object(
                { branchIndex: Type.Number(), stepName: Type.String() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Duplicate Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('SET_SKIP_ACTION'),
              request: Type.Object(
                { names: Type.Array(Type.String()), skip: Type.Boolean() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Skip Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_METADATA'),
              request: Type.Object(
                {
                  metadata: Type.Optional(
                    Type.Union([
                      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                      Type.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Metadata' },
          ),
          Type.Object(
            {
              type: Type.Literal('MOVE_BRANCH'),
              request: Type.Object(
                {
                  sourceBranchIndex: Type.Number(),
                  targetBranchIndex: Type.Number(),
                  stepName: Type.String(),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              type: Type.Literal('SAVE_SAMPLE_DATA'),
              request: Type.Object(
                {
                  stepName: Type.String(),
                  payload: Type.Any(),
                  type: Type.Union([Type.Literal('INPUT'), Type.Literal('OUTPUT')]),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_MINUTES_SAVED'),
              request: Type.Object(
                { timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])) },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Minutes Saved' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_OWNER'),
              request: Type.Object({ ownerId: Type.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Update Owner' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_NOTE'),
              request: Type.Object(
                {
                  id: Type.String(),
                  content: Type.String(),
                  ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  color: Type.Union([
                    Type.Literal('orange'),
                    Type.Literal('red'),
                    Type.Literal('green'),
                    Type.Literal('blue'),
                    Type.Literal('purple'),
                    Type.Literal('yellow'),
                  ]),
                  position: Type.Object(
                    { x: Type.Number(), y: Type.Number() },
                    { additionalProperties: false },
                  ),
                  size: Type.Object(
                    { width: Type.Number(), height: Type.Number() },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Note' },
          ),
          Type.Object(
            {
              type: Type.Literal('DELETE_NOTE'),
              request: Type.Object({ id: Type.String() }, { additionalProperties: false }),
            },
            { additionalProperties: false, description: 'Delete Note' },
          ),
          Type.Object(
            {
              type: Type.Literal('ADD_NOTE'),
              request: Type.Object(
                {
                  id: Type.String(),
                  content: Type.String(),
                  color: Type.Union([
                    Type.Literal('orange'),
                    Type.Literal('red'),
                    Type.Literal('green'),
                    Type.Literal('blue'),
                    Type.Literal('purple'),
                    Type.Literal('yellow'),
                  ]),
                  position: Type.Object(
                    { x: Type.Number(), y: Type.Number() },
                    { additionalProperties: false },
                  ),
                  size: Type.Object(
                    { width: Type.Number(), height: Type.Number() },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Add Note' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_SAMPLE_DATA_INFO'),
              request: Type.Object(
                {
                  stepName: Type.String(),
                  sampleDataSettings: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          sampleDataFileId: Type.Optional(Type.String()),
                          sampleDataInputFileId: Type.Optional(Type.String()),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Null(),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false, description: 'Update Sample Data Info' },
          ),
        ]),
        reason: Type.Optional(Type.String()),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.updated', additionalProperties: false },
)

export type FlowUpdated = Static<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.deleted'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        flowVersion: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            flowId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.deleted', additionalProperties: false },
)

export type FlowDeleted = Static<typeof FlowDeletedSchema>

export const FlowPublishedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.published'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        flowVersion: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            flowId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.published', additionalProperties: false },
)

export type FlowPublished = Static<typeof FlowPublishedSchema>

export const FlowActivatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.activated'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        flowVersion: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            flowId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.activated', additionalProperties: false },
)

export type FlowActivated = Static<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.deactivated'),
    data: Type.Object(
      {
        flow: Type.Object(
          {
            id: Type.String(),
            externalId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        flowVersion: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            flowId: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object(
            {
              displayName: Type.String(),
              externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.deactivated', additionalProperties: false },
)

export type FlowDeactivated = Static<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('connection.upserted'),
    data: Type.Object(
      {
        connection: Type.Object(
          {
            displayName: Type.String(),
            externalId: Type.String(),
            pieceName: Type.String(),
            status: Type.String(),
            type: Type.String(),
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'connection.upserted', additionalProperties: false },
)

export type ConnectionUpserted = Static<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('connection.deleted'),
    data: Type.Object(
      {
        connection: Type.Object(
          {
            displayName: Type.String(),
            externalId: Type.String(),
            pieceName: Type.String(),
            status: Type.String(),
            type: Type.String(),
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'connection.deleted', additionalProperties: false },
)

export type ConnectionDeleted = Static<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.created'),
    data: Type.Object(
      {
        folder: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'folder.created', additionalProperties: false },
)

export type FolderCreated = Static<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.updated'),
    data: Type.Object(
      {
        folder: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'folder.updated', additionalProperties: false },
)

export type FolderUpdated = Static<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('folder.deleted'),
    data: Type.Object(
      {
        folder: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'folder.deleted', additionalProperties: false },
)

export type FolderDeleted = Static<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.started'),
    data: Type.Object(
      {
        flowRun: Type.Object(
          {
            id: Type.String(),
            startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            duration: Type.Optional(Type.Number()),
            triggeredBy: Type.Optional(Type.String()),
            environment: Type.String(),
            flowId: Type.String(),
            flowVersionId: Type.String(),
            stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            flowDisplayName: Type.Optional(Type.String()),
            status: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.run.started', additionalProperties: false },
)

export type FlowRunStarted = Static<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.finished'),
    data: Type.Object(
      {
        flowRun: Type.Object(
          {
            id: Type.String(),
            startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            duration: Type.Optional(Type.Number()),
            triggeredBy: Type.Optional(Type.String()),
            environment: Type.String(),
            flowId: Type.String(),
            flowVersionId: Type.String(),
            stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            flowDisplayName: Type.Optional(Type.String()),
            status: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.run.finished', additionalProperties: false },
)

export type FlowRunFinished = Static<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.retried'),
    data: Type.Object(
      {
        flowRun: Type.Object(
          {
            id: Type.String(),
            startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            duration: Type.Optional(Type.Number()),
            triggeredBy: Type.Optional(Type.String()),
            environment: Type.String(),
            flowId: Type.String(),
            flowVersionId: Type.String(),
            stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            flowDisplayName: Type.Optional(Type.String()),
            status: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.run.retried', additionalProperties: false },
)

export type FlowRunRetried = Static<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.signed.up'),
    data: Type.Object(
      {
        source: Type.Optional(
          Type.Union([Type.Literal('credentials'), Type.Literal('sso'), Type.Literal('managed')]),
        ),
        method: Type.Optional(
          Type.Union([
            Type.Literal('EMAIL'),
            Type.Literal('GOOGLE'),
            Type.Literal('SAML'),
            Type.Literal('JWT'),
          ]),
        ),
        user: Type.Optional(
          Type.Object(
            {
              email: Type.String(),
              id: Type.String(),
              firstName: Type.String(),
              lastName: Type.String(),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.signed.up', additionalProperties: false },
)

export type UserSignedUp = Static<typeof UserSignedUpSchema>

export const UserSignedInSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.signed.in'),
    data: Type.Object(
      {
        user: Type.Optional(
          Type.Object(
            {
              email: Type.String(),
              id: Type.String(),
              firstName: Type.String(),
              lastName: Type.String(),
            },
            { additionalProperties: false },
          ),
        ),
        method: Type.Optional(
          Type.Union([
            Type.Literal('EMAIL'),
            Type.Literal('GOOGLE'),
            Type.Literal('SAML'),
            Type.Literal('JWT'),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.signed.in', additionalProperties: false },
)

export type UserSignedIn = Static<typeof UserSignedInSchema>

export const UserPasswordResetSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.password.reset'),
    data: Type.Object(
      {
        user: Type.Optional(
          Type.Object(
            {
              email: Type.String(),
              id: Type.String(),
              firstName: Type.String(),
              lastName: Type.String(),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.password.reset', additionalProperties: false },
)

export type UserPasswordReset = Static<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.sent'),
    data: Type.Object(
      {
        invitation: Type.Object(
          {
            id: Type.String(),
            email: Type.String(),
            type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
            platformRole: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OPERATOR'),
                ]),
                Type.Null(),
              ]),
            ),
            projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: Type.Optional(
          Type.Union([
            Type.Object(
              { id: Type.String(), name: Type.String() },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.invitation.sent', additionalProperties: false },
)

export type UserInvitationSent = Static<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.accepted'),
    data: Type.Object(
      {
        invitation: Type.Object(
          {
            id: Type.String(),
            email: Type.String(),
            type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
            platformRole: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OPERATOR'),
                ]),
                Type.Null(),
              ]),
            ),
            projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: Type.Optional(
          Type.Union([
            Type.Object(
              { id: Type.String(), name: Type.String() },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.invitation.accepted', additionalProperties: false },
)

export type UserInvitationAccepted = Static<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.invitation.deleted'),
    data: Type.Object(
      {
        invitation: Type.Object(
          {
            id: Type.String(),
            email: Type.String(),
            type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
            platformRole: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OPERATOR'),
                ]),
                Type.Null(),
              ]),
            ),
            projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
        projectRole: Type.Optional(
          Type.Union([
            Type.Object(
              { id: Type.String(), name: Type.String() },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.invitation.deleted', additionalProperties: false },
)

export type UserInvitationDeleted = Static<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('user.email.verified'),
    data: Type.Object(
      {
        user: Type.Optional(
          Type.Object(
            {
              email: Type.String(),
              id: Type.String(),
              firstName: Type.String(),
              lastName: Type.String(),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'user.email.verified', additionalProperties: false },
)

export type UserEmailVerified = Static<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Union([Type.Literal('signing.key.created')]),
    data: Type.Object(
      {
        signingKey: Type.Object(
          {
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            displayName: Type.String(),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'signing.key.created', additionalProperties: false },
)

export type SigningKeyCreated = Static<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Union([
      Type.Literal('project.role.created'),
      Type.Literal('project.role.updated'),
      Type.Literal('project.role.deleted'),
    ]),
    data: Type.Object(
      {
        projectRole: Type.Object(
          {
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            name: Type.String(),
            permissions: Type.Array(Type.String()),
            platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'project.role.created', additionalProperties: false },
)

export type ProjectRoleCreated = Static<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.release.created'),
    data: Type.Object(
      {
        release: Type.Object(
          {
            name: Type.String(),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            type: Type.String(),
            projectId: Type.String(),
            importedByUser: Type.Optional(
              Type.Object(
                {
                  id: Type.String(),
                  email: Type.String(),
                  firstName: Type.String(),
                  status: Type.String(),
                  externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  platformRole: Type.String(),
                  lastName: Type.String(),
                  created: Type.String(),
                  updated: Type.String(),
                  lastActiveDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
  { ref: 'project.release.created', additionalProperties: false },
)

export type ProjectReleaseCreated = Static<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    name: Type.String(),
    type: Type.Union([Type.Literal('OFFICIAL'), Type.Literal('SHARED'), Type.Literal('CUSTOM')]),
    summary: Type.String(),
    description: Type.String(),
    tags: Type.Array(
      Type.Object(
        {
          title: Type.String(),
          color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
          icon: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    blogUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    author: Type.String(),
    categories: Type.Array(Type.String()),
    pieces: Type.Array(Type.String()),
    platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    flows: Type.Optional(
      Type.Array(
        Type.Object(
          {
            displayName: Type.String(),
            trigger: Type.Union([
              Type.Object(
                {
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  lastUpdatedDate: Type.String(),
                  type: Type.Literal('PIECE_TRIGGER'),
                  settings: Type.Object(
                    {
                      sampleData: Type.Optional(
                        Type.Object(
                          {
                            sampleDataFileId: Type.Optional(Type.String()),
                            sampleDataInputFileId: Type.Optional(Type.String()),
                            lastTestDate: Type.Optional(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                            schema: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        { propertyNames: Type.String() },
                      ),
                      customLogoUrl: Type.Optional(Type.String()),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                    },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  lastUpdatedDate: Type.String(),
                  type: Type.Literal('EMPTY'),
                  settings: Type.Any(),
                },
                { additionalProperties: false },
              ),
            ]),
            valid: Type.Boolean(),
            schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            description: Type.Optional(Type.String()),
            notes: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    id: Type.String(),
                    content: Type.String(),
                    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    color: Type.Union([
                      Type.Literal('orange'),
                      Type.Literal('red'),
                      Type.Literal('green'),
                      Type.Literal('blue'),
                      Type.Literal('purple'),
                      Type.Literal('yellow'),
                    ]),
                    position: Type.Object(
                      { x: Type.Number(), y: Type.Number() },
                      { additionalProperties: false },
                    ),
                    size: Type.Object(
                      { width: Type.Number(), height: Type.Number() },
                      { additionalProperties: false },
                    ),
                    createdAt: Type.String(),
                    updatedAt: Type.String(),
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
    tables: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.String(),
            externalId: Type.String(),
            fields: Type.Array(
              Type.Object(
                {
                  name: Type.String(),
                  type: Type.String(),
                  data: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          options: Type.Array(
                            Type.Object({ value: Type.String() }, { additionalProperties: false }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  externalId: Type.String(),
                },
                { additionalProperties: false },
              ),
            ),
            status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            trigger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            data: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    type: Type.Literal('CSV'),
                    rows: Type.Array(
                      Type.Array(
                        Type.Object(
                          { fieldId: Type.String(), value: Type.String() },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    status: Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')]),
  },
  { ref: 'template', additionalProperties: false },
)

export type Template = Static<typeof TemplateSchema>

export const FolderSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    displayName: Type.String(),
    displayOrder: Type.Number(),
  },
  { ref: 'folder', additionalProperties: false },
)

export type Folder = Static<typeof FolderSchema>

export const UserInvitationSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    email: Type.String(),
    status: Type.Union([Type.Literal('PENDING'), Type.Literal('ACCEPTED')]),
    type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
    platformId: Type.String(),
    platformRole: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
        Type.Null(),
      ]),
    ),
    projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    projectRoleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    projectRole: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            name: Type.String(),
            permissions: Type.Array(Type.String()),
            platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            type: Type.String(),
            userCount: Type.Optional(Type.Number()),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'user-invitation', additionalProperties: false },
)

export type UserInvitation = Static<typeof UserInvitationSchema>

export const ProjectMemberSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    userId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    projectId: Type.String(),
    projectRoleId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  },
  { ref: 'project-member', additionalProperties: false },
)

export type ProjectMember = Static<typeof ProjectMemberSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    ownerId: Type.String(),
    displayName: Type.String(),
    platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    maxConcurrentJobs: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    type: Type.Union([Type.Literal('TEAM'), Type.Literal('PERSONAL')]),
    icon: Type.Object(
      {
        color: Type.Union([
          Type.Literal('RED'),
          Type.Literal('BLUE'),
          Type.Literal('YELLOW'),
          Type.Literal('PURPLE'),
          Type.Literal('GREEN'),
          Type.Literal('PINK'),
          Type.Literal('VIOLET'),
          Type.Literal('ORANGE'),
          Type.Literal('DARK_GREEN'),
          Type.Literal('CYAN'),
          Type.Literal('LAVENDER'),
          Type.Literal('DEEP_ORANGE'),
        ]),
      },
      { additionalProperties: false },
    ),
    externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releasesEnabled: Type.Boolean(),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    poolId: Type.Optional(Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()])),
    plan: Type.Object(
      {
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
        projectId: Type.String(),
        locked: Type.Optional(Type.Boolean({ default: false })),
        name: Type.String(),
        piecesFilterType: Type.Union([Type.Literal('NONE'), Type.Literal('ALLOWED')]),
        pieces: Type.Array(Type.String()),
      },
      { additionalProperties: false },
    ),
    analytics: Type.Object(
      {
        totalUsers: Type.Number(),
        activeUsers: Type.Number(),
        totalFlows: Type.Number(),
        activeFlows: Type.Number(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'project', additionalProperties: false },
)

export type Project = Static<typeof ProjectSchema>

export const FlowSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    externalId: Type.String(),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
    publishedVersionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    operationStatus: Type.Union([
      Type.Literal('NONE'),
      Type.Literal('DELETING'),
      Type.Literal('ENABLING'),
      Type.Literal('DISABLING'),
    ]),
    timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'flow', additionalProperties: false },
)

export type Flow = Static<typeof FlowSchema>

export const FlowRunSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    flowId: Type.String(),
    parentRunId: Type.Optional(Type.String()),
    failParentOnFailure: Type.Boolean(),
    triggeredBy: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    flowVersionId: Type.String(),
    flowVersion: Type.Optional(
      Type.Object({ displayName: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    logsFileId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Union([
      Type.Literal('FAILED'),
      Type.Literal('QUOTA_EXCEEDED'),
      Type.Literal('INTERNAL_ERROR'),
      Type.Literal('PAUSED'),
      Type.Literal('QUEUED'),
      Type.Literal('RUNNING'),
      Type.Literal('SUCCEEDED'),
      Type.Literal('MEMORY_LIMIT_EXCEEDED'),
      Type.Literal('TIMEOUT'),
      Type.Literal('CANCELED'),
      Type.Literal('LOG_SIZE_EXCEEDED'),
    ]),
    startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environment: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('TESTING')]),
    steps: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    failedStep: Type.Optional(
      Type.Object(
        { name: Type.String(), displayName: Type.String() },
        { additionalProperties: false },
      ),
    ),
    stepNameToTest: Type.Optional(Type.String()),
    archivedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stepsCount: Type.Optional(Type.Number()),
  },
  { ref: 'flow-run', additionalProperties: false },
)

export type FlowRun = Static<typeof FlowRunSchema>

export const PieceSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.String(),
    displayName: Type.String(),
    logoUrl: Type.String(),
    description: Type.String(),
    authors: Type.Array(Type.String()),
    platformId: Type.Optional(Type.String()),
    directoryPath: Type.Optional(Type.String()),
    auth: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Object(
            {
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              username: Type.Object(
                { displayName: Type.String(), description: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              password: Type.Object(
                { displayName: Type.String(), description: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              type: Type.Literal('BASIC_AUTH'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              props: Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object(
                    {
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('SHORT_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('LONG_TEXT'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('NUMBER'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      type: Type.Literal('CHECKBOX'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      displayName: Type.String(),
                      description: Type.Optional(Type.String()),
                      options: Type.Object(
                        {
                          disabled: Type.Optional(Type.Boolean()),
                          placeholder: Type.Optional(Type.String()),
                          options: Type.Array(
                            Type.Object(
                              { label: Type.String(), value: Type.Any() },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      type: Type.Literal('STATIC_DROPDOWN'),
                      required: Type.Boolean(),
                      defaultValue: Type.Optional(Type.Any()),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                { propertyNames: Type.String() },
              ),
              type: Type.Literal('CUSTOM_AUTH'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              props: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SHORT_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SECRET_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        options: Type.Object(
                          {
                            disabled: Type.Optional(Type.Boolean()),
                            placeholder: Type.Optional(Type.String()),
                            options: Type.Array(
                              Type.Object(
                                { label: Type.String(), value: Type.Any() },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        type: Type.Literal('STATIC_DROPDOWN'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  { propertyNames: Type.String() },
                ),
              ),
              authUrl: Type.String(),
              tokenUrl: Type.String(),
              scope: Type.Array(Type.String()),
              prompt: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('consent'),
                  Type.Literal('login'),
                  Type.Literal('omit'),
                ]),
              ),
              pkce: Type.Optional(Type.Boolean()),
              pkceMethod: Type.Optional(Type.Union([Type.Literal('plain'), Type.Literal('S256')])),
              authorizationMethod: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              grantType: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('authorization_code'),
                    Type.Literal('client_credentials'),
                  ]),
                  Type.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: Type.Optional(
                Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('OAUTH2'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              displayName: Type.String(),
              description: Type.Optional(Type.String()),
              type: Type.Literal('SECRET_TEXT'),
              required: Type.Boolean(),
              defaultValue: Type.Optional(Type.Any()),
            },
            { additionalProperties: false },
          ),
        ]),
        Type.Array(
          Type.Union([
            Type.Object(
              {
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                username: Type.Object(
                  { displayName: Type.String(), description: Type.Optional(Type.String()) },
                  { additionalProperties: false },
                ),
                password: Type.Object(
                  { displayName: Type.String(), description: Type.Optional(Type.String()) },
                  { additionalProperties: false },
                ),
                type: Type.Literal('BASIC_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Record(
                  Type.String(),
                  Type.Union([
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('SHORT_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('LONG_TEXT'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('NUMBER'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        type: Type.Literal('CHECKBOX'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        displayName: Type.String(),
                        description: Type.Optional(Type.String()),
                        options: Type.Object(
                          {
                            disabled: Type.Optional(Type.Boolean()),
                            placeholder: Type.Optional(Type.String()),
                            options: Type.Array(
                              Type.Object(
                                { label: Type.String(), value: Type.Any() },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        type: Type.Literal('STATIC_DROPDOWN'),
                        required: Type.Boolean(),
                        defaultValue: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  { propertyNames: Type.String() },
                ),
                type: Type.Literal('CUSTOM_AUTH'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                props: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Object(
                        {
                          displayName: Type.String(),
                          description: Type.Optional(Type.String()),
                          type: Type.Literal('SHORT_TEXT'),
                          required: Type.Boolean(),
                          defaultValue: Type.Optional(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          displayName: Type.String(),
                          description: Type.Optional(Type.String()),
                          type: Type.Literal('SECRET_TEXT'),
                          required: Type.Boolean(),
                          defaultValue: Type.Optional(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                      Type.Object(
                        {
                          displayName: Type.String(),
                          description: Type.Optional(Type.String()),
                          options: Type.Object(
                            {
                              disabled: Type.Optional(Type.Boolean()),
                              placeholder: Type.Optional(Type.String()),
                              options: Type.Array(
                                Type.Object(
                                  { label: Type.String(), value: Type.Any() },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          type: Type.Literal('STATIC_DROPDOWN'),
                          required: Type.Boolean(),
                          defaultValue: Type.Optional(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                    ]),
                    { propertyNames: Type.String() },
                  ),
                ),
                authUrl: Type.String(),
                tokenUrl: Type.String(),
                scope: Type.Array(Type.String()),
                prompt: Type.Optional(
                  Type.Union([
                    Type.Literal('none'),
                    Type.Literal('consent'),
                    Type.Literal('login'),
                    Type.Literal('omit'),
                  ]),
                ),
                pkce: Type.Optional(Type.Boolean()),
                pkceMethod: Type.Optional(
                  Type.Union([Type.Literal('plain'), Type.Literal('S256')]),
                ),
                authorizationMethod: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                grantType: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('authorization_code'),
                      Type.Literal('client_credentials'),
                    ]),
                    Type.Literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: Type.Optional(
                  Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                ),
                type: Type.Literal('OAUTH2'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                displayName: Type.String(),
                description: Type.Optional(Type.String()),
                type: Type.Literal('SECRET_TEXT'),
                required: Type.Boolean(),
                defaultValue: Type.Optional(Type.Any()),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ]),
    ),
    version: Type.String(),
    categories: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ARTIFICIAL_INTELLIGENCE'),
          Type.Literal('COMMUNICATION'),
          Type.Literal('COMMERCE'),
          Type.Literal('CORE'),
          Type.Literal('UNIVERSAL_AI'),
          Type.Literal('FLOW_CONTROL'),
          Type.Literal('BUSINESS_INTELLIGENCE'),
          Type.Literal('ACCOUNTING'),
          Type.Literal('PRODUCTIVITY'),
          Type.Literal('CONTENT_AND_FILES'),
          Type.Literal('DEVELOPER_TOOLS'),
          Type.Literal('CUSTOMER_SUPPORT'),
          Type.Literal('FORMS_AND_SURVEYS'),
          Type.Literal('HUMAN_RESOURCES'),
          Type.Literal('PAYMENT_PROCESSING'),
          Type.Literal('MARKETING'),
          Type.Literal('SALES_AND_CRM'),
        ]),
      ),
    ),
    minimumSupportedRelease: Type.Optional(Type.String()),
    maximumSupportedRelease: Type.Optional(Type.String()),
    i18n: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
        { propertyNames: Type.String() },
      ),
    ),
    actions: Type.Record(
      Type.String(),
      Type.Object(
        {
          name: Type.String(),
          displayName: Type.String(),
          description: Type.String(),
          props: Type.Record(
            Type.String(),
            Type.Union([
              Type.Union([
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SHORT_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('LONG_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('MARKDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('CHECKBOX'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object(
                      {
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object(
                            { label: Type.String(), value: Type.Any() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('STATIC_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object(
                      {
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object(
                            { label: Type.String(), value: Type.Any() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                    refreshers: Type.Array(Type.String()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                    refreshers: Type.Array(Type.String()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    refreshers: Type.Array(Type.String()),
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DYNAMIC'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('NUMBER'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    properties: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('SHORT_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('LONG_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                            refreshers: Type.Array(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('CHECKBOX'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('NUMBER'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('FILE'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('DATE_TIME'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    type: Type.Literal('ARRAY'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('OBJECT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('JSON'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DATE_TIME'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('FILE'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('COLOR'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
              ]),
              Type.Union([
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    username: Type.Object(
                      { displayName: Type.String(), description: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    password: Type.Object(
                      { displayName: Type.String(), description: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('BASIC_AUTH'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    props: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('SHORT_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('LONG_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('NUMBER'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('CHECKBOX'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    type: Type.Literal('CUSTOM_AUTH'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    props: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              type: Type.Literal('SHORT_TEXT'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              type: Type.Literal('SECRET_TEXT'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              options: Type.Object(
                                {
                                  disabled: Type.Optional(Type.Boolean()),
                                  placeholder: Type.Optional(Type.String()),
                                  options: Type.Array(
                                    Type.Object(
                                      { label: Type.String(), value: Type.Any() },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              type: Type.Literal('STATIC_DROPDOWN'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        { propertyNames: Type.String() },
                      ),
                    ),
                    authUrl: Type.String(),
                    tokenUrl: Type.String(),
                    scope: Type.Array(Type.String()),
                    prompt: Type.Optional(
                      Type.Union([
                        Type.Literal('none'),
                        Type.Literal('consent'),
                        Type.Literal('login'),
                        Type.Literal('omit'),
                      ]),
                    ),
                    pkce: Type.Optional(Type.Boolean()),
                    pkceMethod: Type.Optional(
                      Type.Union([Type.Literal('plain'), Type.Literal('S256')]),
                    ),
                    authorizationMethod: Type.Optional(
                      Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                    ),
                    grantType: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('authorization_code'),
                          Type.Literal('client_credentials'),
                        ]),
                        Type.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: Type.Optional(
                      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                    ),
                    type: Type.Literal('OAUTH2'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SECRET_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ]),
            { propertyNames: Type.String() },
          ),
          requireAuth: Type.Boolean(),
          errorHandlingOptions: Type.Optional(
            Type.Object(
              {
                retryOnFailure: Type.Object(
                  {
                    defaultValue: Type.Optional(Type.Boolean()),
                    hide: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
                continueOnFailure: Type.Object(
                  {
                    defaultValue: Type.Optional(Type.Boolean()),
                    hide: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
      { propertyNames: Type.String() },
    ),
    triggers: Type.Record(
      Type.String(),
      Type.Object(
        {
          name: Type.String(),
          displayName: Type.String(),
          description: Type.String(),
          props: Type.Record(
            Type.String(),
            Type.Union([
              Type.Union([
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SHORT_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('LONG_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('MARKDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('CHECKBOX'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object(
                      {
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object(
                            { label: Type.String(), value: Type.Any() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('STATIC_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    options: Type.Object(
                      {
                        disabled: Type.Optional(Type.Boolean()),
                        placeholder: Type.Optional(Type.String()),
                        options: Type.Array(
                          Type.Object(
                            { label: Type.String(), value: Type.Any() },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                    refreshers: Type.Array(Type.String()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                    refreshers: Type.Array(Type.String()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    refreshers: Type.Array(Type.String()),
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DYNAMIC'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('NUMBER'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    properties: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('SHORT_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('LONG_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('MULTI_SELECT_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                            refreshers: Type.Array(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('CHECKBOX'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('NUMBER'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('FILE'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('DATE_TIME'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    type: Type.Literal('ARRAY'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('OBJECT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('JSON'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('DATE_TIME'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('FILE'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('COLOR'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
              ]),
              Type.Union([
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    username: Type.Object(
                      { displayName: Type.String(), description: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    password: Type.Object(
                      { displayName: Type.String(), description: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    type: Type.Literal('BASIC_AUTH'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    props: Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('SHORT_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('LONG_TEXT'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('NUMBER'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            type: Type.Literal('CHECKBOX'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            displayName: Type.String(),
                            description: Type.Optional(Type.String()),
                            options: Type.Object(
                              {
                                disabled: Type.Optional(Type.Boolean()),
                                placeholder: Type.Optional(Type.String()),
                                options: Type.Array(
                                  Type.Object(
                                    { label: Type.String(), value: Type.Any() },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            type: Type.Literal('STATIC_DROPDOWN'),
                            required: Type.Boolean(),
                            defaultValue: Type.Optional(Type.Any()),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      { propertyNames: Type.String() },
                    ),
                    type: Type.Literal('CUSTOM_AUTH'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    props: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              type: Type.Literal('SHORT_TEXT'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              type: Type.Literal('SECRET_TEXT'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              displayName: Type.String(),
                              description: Type.Optional(Type.String()),
                              options: Type.Object(
                                {
                                  disabled: Type.Optional(Type.Boolean()),
                                  placeholder: Type.Optional(Type.String()),
                                  options: Type.Array(
                                    Type.Object(
                                      { label: Type.String(), value: Type.Any() },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              type: Type.Literal('STATIC_DROPDOWN'),
                              required: Type.Boolean(),
                              defaultValue: Type.Optional(Type.Any()),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        { propertyNames: Type.String() },
                      ),
                    ),
                    authUrl: Type.String(),
                    tokenUrl: Type.String(),
                    scope: Type.Array(Type.String()),
                    prompt: Type.Optional(
                      Type.Union([
                        Type.Literal('none'),
                        Type.Literal('consent'),
                        Type.Literal('login'),
                        Type.Literal('omit'),
                      ]),
                    ),
                    pkce: Type.Optional(Type.Boolean()),
                    pkceMethod: Type.Optional(
                      Type.Union([Type.Literal('plain'), Type.Literal('S256')]),
                    ),
                    authorizationMethod: Type.Optional(
                      Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                    ),
                    grantType: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('authorization_code'),
                          Type.Literal('client_credentials'),
                        ]),
                        Type.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: Type.Optional(
                      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                    ),
                    type: Type.Literal('OAUTH2'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    displayName: Type.String(),
                    description: Type.Optional(Type.String()),
                    type: Type.Literal('SECRET_TEXT'),
                    required: Type.Boolean(),
                    defaultValue: Type.Optional(Type.Any()),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ]),
            { propertyNames: Type.String() },
          ),
          errorHandlingOptions: Type.Optional(
            Type.Object(
              {
                retryOnFailure: Type.Object(
                  {
                    defaultValue: Type.Optional(Type.Boolean()),
                    hide: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
                continueOnFailure: Type.Object(
                  {
                    defaultValue: Type.Optional(Type.Boolean()),
                    hide: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: Type.Union([
            Type.Literal('POLLING'),
            Type.Literal('WEBHOOK'),
            Type.Literal('APP_WEBHOOK'),
            Type.Literal('MANUAL'),
          ]),
          sampleData: Type.Any(),
          handshakeConfiguration: Type.Optional(Type.Any()),
          renewConfiguration: Type.Optional(
            Type.Union([
              Type.Object(
                { strategy: Type.Literal('CRON'), cronExpression: Type.String() },
                { additionalProperties: false },
              ),
              Type.Object({ strategy: Type.Literal('NONE') }, { additionalProperties: false }),
            ]),
          ),
          testStrategy: Type.Union([Type.Literal('SIMULATION'), Type.Literal('TEST_FUNCTION')]),
        },
        { additionalProperties: false },
      ),
      { propertyNames: Type.String() },
    ),
  },
  { ref: 'piece', additionalProperties: false },
)

export type Piece = Static<typeof PieceSchema>

export const GitRepoSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    remoteUrl: Type.String(),
    branch: Type.String(),
    branchType: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('DEVELOPMENT')]),
    projectId: Type.String(),
    slug: Type.String(),
  },
  { ref: 'git-repo', additionalProperties: false },
)

export type GitRepo = Static<typeof GitRepoSchema>

export const ProjectReleaseSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    projectId: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fileId: Type.String(),
    type: Type.Union([Type.Literal('GIT'), Type.Literal('PROJECT'), Type.Literal('ROLLBACK')]),
    importedByUser: Type.Optional(UserSchema),
  },
  { ref: 'project-release', additionalProperties: false },
)

export type ProjectRelease = Static<typeof ProjectReleaseSchema>

export const EmbeddingSchema = Type.Object(
  {
    allowedEmbedOrigins: Type.Array(Type.String({ format: 'uri', maxLength: 300 }), {
      minItems: 1,
      maxItems: 50,
    }),
  },
  { ref: 'embedding', additionalProperties: false },
)

export type Embedding = Static<typeof EmbeddingSchema>

export const VariableInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    name: Type.String(),
    projectId: Type.String(),
    platformId: Type.String(),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([UserInputSchema, Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'variableInput' },
)

export type VariableInput = Static<typeof VariableInputSchema>

export const VariableSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    name: Type.String(),
    projectId: Type.String(),
    platformId: Type.String(),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([UserSchema, Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'variable', additionalProperties: false },
)

export type Variable = Static<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('audit.log.retention.updated'),
    data: Type.Object({
      previousRetentionDays: Type.Union([Type.Number(), Type.Null()]),
      retentionDays: Type.Union([Type.Number(), Type.Null()]),
      instanceLimitDays: Type.Union([Type.Number(), Type.Null()]),
    }),
  },
  { ref: 'audit.log.retention.updatedInput' },
)

export type AuditLogRetentionUpdatedInput = Static<typeof AuditLogRetentionUpdatedInputSchema>

export const AuditLogRetentionUpdatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('audit.log.retention.updated'),
    data: Type.Object(
      {
        previousRetentionDays: Type.Union([Type.Number(), Type.Null()]),
        retentionDays: Type.Union([Type.Number(), Type.Null()]),
        instanceLimitDays: Type.Union([Type.Number(), Type.Null()]),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'audit.log.retention.updated', additionalProperties: false },
)

export type AuditLogRetentionUpdated = Static<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.email.enabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.email.enabledInput' },
)

export type AuthenticationEmailEnabledInput = Static<typeof AuthenticationEmailEnabledInputSchema>

export const AuthenticationEmailEnabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.email.enabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.email.enabled', additionalProperties: false },
)

export type AuthenticationEmailEnabled = Static<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.email.disabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.email.disabledInput' },
)

export type AuthenticationEmailDisabledInput = Static<typeof AuthenticationEmailDisabledInputSchema>

export const AuthenticationEmailDisabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.email.disabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.email.disabled', additionalProperties: false },
)

export type AuthenticationEmailDisabled = Static<typeof AuthenticationEmailDisabledSchema>

export const AuthenticationGoogleEnabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.google.enabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.google.enabledInput' },
)

export type AuthenticationGoogleEnabledInput = Static<typeof AuthenticationGoogleEnabledInputSchema>

export const AuthenticationGoogleEnabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.google.enabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.google.enabled', additionalProperties: false },
)

export type AuthenticationGoogleEnabled = Static<typeof AuthenticationGoogleEnabledSchema>

export const AuthenticationGoogleDisabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.google.disabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.google.disabledInput' },
)

export type AuthenticationGoogleDisabledInput = Static<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.google.disabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.google.disabled', additionalProperties: false },
)

export type AuthenticationGoogleDisabled = Static<typeof AuthenticationGoogleDisabledSchema>

export const AuthenticationAllowedDomainAddedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.added'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'authentication.allowed.domain.addedInput' },
)

export type AuthenticationAllowedDomainAddedInput = Static<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.added'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'authentication.allowed.domain.added', additionalProperties: false },
)

export type AuthenticationAllowedDomainAdded = Static<typeof AuthenticationAllowedDomainAddedSchema>

export const AuthenticationAllowedDomainRemovedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.removed'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'authentication.allowed.domain.removedInput' },
)

export type AuthenticationAllowedDomainRemovedInput = Static<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.removed'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'authentication.allowed.domain.removed', additionalProperties: false },
)

export type AuthenticationAllowedDomainRemoved = Static<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.enforcement.enabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.allowed.domain.enforcement.enabledInput' },
)

export type AuthenticationAllowedDomainEnforcementEnabledInput = Static<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.enforcement.enabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.allowed.domain.enforcement.enabled', additionalProperties: false },
)

export type AuthenticationAllowedDomainEnforcementEnabled = Static<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.enforcement.disabled'),
    data: Type.Object({}),
  },
  { ref: 'authentication.allowed.domain.enforcement.disabledInput' },
)

export type AuthenticationAllowedDomainEnforcementDisabledInput = Static<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('authentication.allowed.domain.enforcement.disabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'authentication.allowed.domain.enforcement.disabled', additionalProperties: false },
)

export type AuthenticationAllowedDomainEnforcementDisabled = Static<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.added'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'sso.domain.addedInput' },
)

export type SsoDomainAddedInput = Static<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.added'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'sso.domain.added', additionalProperties: false },
)

export type SsoDomainAdded = Static<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.verified'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'sso.domain.verifiedInput' },
)

export type SsoDomainVerifiedInput = Static<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.verified'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'sso.domain.verified', additionalProperties: false },
)

export type SsoDomainVerified = Static<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.verification.cancelled'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'sso.domain.verification.cancelledInput' },
)

export type SsoDomainVerificationCancelledInput = Static<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.verification.cancelled'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'sso.domain.verification.cancelled', additionalProperties: false },
)

export type SsoDomainVerificationCancelled = Static<typeof SsoDomainVerificationCancelledSchema>

export const SsoDomainRemovedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.removed'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'sso.domain.removedInput' },
)

export type SsoDomainRemovedInput = Static<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.removed'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'sso.domain.removed', additionalProperties: false },
)

export type SsoDomainRemoved = Static<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.expired'),
    data: Type.Object({ domain: Type.String() }),
  },
  { ref: 'sso.domain.expiredInput' },
)

export type SsoDomainExpiredInput = Static<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.domain.expired'),
    data: Type.Object({ domain: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'sso.domain.expired', additionalProperties: false },
)

export type SsoDomainExpired = Static<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.connected'),
    data: Type.Object({}),
  },
  { ref: 'sso.saml.connectedInput' },
)

export type SsoSamlConnectedInput = Static<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.connected'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'sso.saml.connected', additionalProperties: false },
)

export type SsoSamlConnected = Static<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.replaced'),
    data: Type.Object({}),
  },
  { ref: 'sso.saml.replacedInput' },
)

export type SsoSamlReplacedInput = Static<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.replaced'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'sso.saml.replaced', additionalProperties: false },
)

export type SsoSamlReplaced = Static<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.disabled'),
    data: Type.Object({}),
  },
  { ref: 'sso.saml.disabledInput' },
)

export type SsoSamlDisabledInput = Static<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.disabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'sso.saml.disabled', additionalProperties: false },
)

export type SsoSamlDisabled = Static<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.enabled'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'sso.saml.enabled', additionalProperties: false },
)

export type SsoSamlEnabled = Static<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('sso.saml.removed'),
    data: Type.Object({}, { additionalProperties: false }),
  },
  { ref: 'sso.saml.removed', additionalProperties: false },
)

export type SsoSamlRemoved = Static<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.action.executed'),
    data: Type.Object(
      {
        source: Type.Union([
          Type.Literal('CHAT'),
          Type.Literal('FLOW_STEP'),
          Type.Literal('AGENT'),
          Type.Literal('AGENT_BUILDER'),
        ]),
        conversation: Type.Optional(
          Type.Object(
            {
              id: Type.String(),
              source: Type.Union([
                Type.Literal('CHAT'),
                Type.Literal('FLOW_STEP'),
                Type.Literal('AGENT'),
                Type.Literal('AGENT_BUILDER'),
              ]),
            },
            { additionalProperties: false },
          ),
        ),
        agent: Type.Optional(
          Type.Object(
            { id: Type.String(), displayName: Type.Optional(Type.String()) },
            { additionalProperties: false },
          ),
        ),
        flow: Type.Optional(
          Type.Object({ id: Type.String(), runId: Type.String() }, { additionalProperties: false }),
        ),
        action: Type.Union([
          Type.Object(
            {
              kind: Type.Literal('PIECE'),
              pieceName: Type.String(),
              pieceDisplayName: Type.String(),
              actionName: Type.String(),
              displayName: Type.String(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { kind: Type.Literal('FLOW'), flowId: Type.String(), displayName: Type.String() },
            { additionalProperties: false },
          ),
        ]),
        outcome: Type.Optional(Type.Union([Type.Literal('SUCCEEDED'), Type.Literal('FAILED')])),
        connection: Type.Optional(
          Type.Object(
            { externalId: Type.String(), label: Type.Optional(Type.String()) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.action.executed', additionalProperties: false },
)

export type AgentActionExecuted = Static<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.requested'),
    data: Type.Object({
      approvalRequestId: Type.String(),
      flowId: Type.String(),
      flowVersionId: Type.String(),
      flowDisplayName: Type.Optional(Type.String()),
      rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  },
  { ref: 'flow.approval.requestedInput' },
)

export type FlowApprovalRequestedInput = Static<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.requested'),
    data: Type.Object(
      {
        approvalRequestId: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        flowDisplayName: Type.Optional(Type.String()),
        rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.approval.requested', additionalProperties: false },
)

export type FlowApprovalRequested = Static<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.granted'),
    data: Type.Object({
      approvalRequestId: Type.String(),
      flowId: Type.String(),
      flowVersionId: Type.String(),
      flowDisplayName: Type.Optional(Type.String()),
      rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  },
  { ref: 'flow.approval.grantedInput' },
)

export type FlowApprovalGrantedInput = Static<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.granted'),
    data: Type.Object(
      {
        approvalRequestId: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        flowDisplayName: Type.Optional(Type.String()),
        rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.approval.granted', additionalProperties: false },
)

export type FlowApprovalGranted = Static<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.rejected'),
    data: Type.Object({
      approvalRequestId: Type.String(),
      flowId: Type.String(),
      flowVersionId: Type.String(),
      flowDisplayName: Type.Optional(Type.String()),
      rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  },
  { ref: 'flow.approval.rejectedInput' },
)

export type FlowApprovalRejectedInput = Static<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.rejected'),
    data: Type.Object(
      {
        approvalRequestId: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        flowDisplayName: Type.Optional(Type.String()),
        rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.approval.rejected', additionalProperties: false },
)

export type FlowApprovalRejected = Static<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.withdrawn'),
    data: Type.Object({
      approvalRequestId: Type.String(),
      flowId: Type.String(),
      flowVersionId: Type.String(),
      flowDisplayName: Type.Optional(Type.String()),
      rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  },
  { ref: 'flow.approval.withdrawnInput' },
)

export type FlowApprovalWithdrawnInput = Static<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.approval.withdrawn'),
    data: Type.Object(
      {
        approvalRequestId: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        flowDisplayName: Type.Optional(Type.String()),
        rejectionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.approval.withdrawn', additionalProperties: false },
)

export type FlowApprovalWithdrawn = Static<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.pieces.upgraded'),
    data: Type.Object({
      flowId: Type.String(),
      flowVersionId: Type.String(),
      steps: Type.Array(
        Type.Object({
          stepName: Type.String(),
          actionOrTriggerName: Type.String(),
          decision: Type.Union([Type.Literal('UPGRADED'), Type.Literal('KEPT')]),
          prevVersion: Type.String(),
          newVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    }),
  },
  { ref: 'flow.pieces.upgradedInput' },
)

export type FlowPiecesUpgradedInput = Static<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.pieces.upgraded'),
    data: Type.Object(
      {
        flowId: Type.String(),
        flowVersionId: Type.String(),
        steps: Type.Array(
          Type.Object(
            {
              stepName: Type.String(),
              actionOrTriggerName: Type.String(),
              decision: Type.Union([Type.Literal('UPGRADED'), Type.Literal('KEPT')]),
              prevVersion: Type.String(),
              newVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.pieces.upgraded', additionalProperties: false },
)

export type FlowPiecesUpgraded = Static<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.pieces.reverted'),
    data: Type.Object({
      flowId: Type.String(),
      flowVersionId: Type.String(),
      steps: Type.Array(
        Type.Object({
          stepName: Type.String(),
          actionOrTriggerName: Type.String(),
          prevVersion: Type.String(),
          newVersion: Type.String(),
        }),
      ),
    }),
  },
  { ref: 'flow.pieces.revertedInput' },
)

export type FlowPiecesRevertedInput = Static<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.pieces.reverted'),
    data: Type.Object(
      {
        flowId: Type.String(),
        flowVersionId: Type.String(),
        steps: Type.Array(
          Type.Object(
            {
              stepName: Type.String(),
              actionOrTriggerName: Type.String(),
              prevVersion: Type.String(),
              newVersion: Type.String(),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.pieces.reverted', additionalProperties: false },
)

export type FlowPiecesReverted = Static<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.resumed'),
    data: Type.Object({
      flowRun: Type.Object({
        id: Type.String(),
        startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        duration: Type.Optional(Type.Number()),
        triggeredBy: Type.Optional(Type.String()),
        environment: Type.String(),
        flowId: Type.String(),
        flowVersionId: Type.String(),
        stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        flowDisplayName: Type.Optional(Type.String()),
        status: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'flow.run.resumedInput' },
)

export type FlowRunResumedInput = Static<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('flow.run.resumed'),
    data: Type.Object(
      {
        flowRun: Type.Object(
          {
            id: Type.String(),
            startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            duration: Type.Optional(Type.Number()),
            triggeredBy: Type.Optional(Type.String()),
            environment: Type.String(),
            flowId: Type.String(),
            flowVersionId: Type.String(),
            stepNameToTest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            flowDisplayName: Type.Optional(Type.String()),
            status: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'flow.run.resumed', additionalProperties: false },
)

export type FlowRunResumed = Static<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.created'),
    data: Type.Object({
      agent: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        publishedDigest: Type.Optional(Type.String()),
        publishedToolNames: Type.Optional(Type.Array(Type.String())),
      }),
    }),
  },
  { ref: 'agent.createdInput' },
)

export type AgentCreatedInput = Static<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.created'),
    data: Type.Object(
      {
        agent: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            publishedDigest: Type.Optional(Type.String()),
            publishedToolNames: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.created', additionalProperties: false },
)

export type AgentCreated = Static<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.updated'),
    data: Type.Object({
      agent: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        publishedDigest: Type.Optional(Type.String()),
        publishedToolNames: Type.Optional(Type.Array(Type.String())),
      }),
    }),
  },
  { ref: 'agent.updatedInput' },
)

export type AgentUpdatedInput = Static<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.updated'),
    data: Type.Object(
      {
        agent: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            publishedDigest: Type.Optional(Type.String()),
            publishedToolNames: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.updated', additionalProperties: false },
)

export type AgentUpdated = Static<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.deleted'),
    data: Type.Object({
      agent: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        publishedDigest: Type.Optional(Type.String()),
        publishedToolNames: Type.Optional(Type.Array(Type.String())),
      }),
    }),
  },
  { ref: 'agent.deletedInput' },
)

export type AgentDeletedInput = Static<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.deleted'),
    data: Type.Object(
      {
        agent: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            publishedDigest: Type.Optional(Type.String()),
            publishedToolNames: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.deleted', additionalProperties: false },
)

export type AgentDeleted = Static<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.published'),
    data: Type.Object({
      agent: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        publishedDigest: Type.Optional(Type.String()),
        publishedToolNames: Type.Optional(Type.Array(Type.String())),
      }),
    }),
  },
  { ref: 'agent.publishedInput' },
)

export type AgentPublishedInput = Static<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.published'),
    data: Type.Object(
      {
        agent: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            publishedDigest: Type.Optional(Type.String()),
            publishedToolNames: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.published', additionalProperties: false },
)

export type AgentPublished = Static<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.unpublished'),
    data: Type.Object({
      agent: Type.Object({
        id: Type.String(),
        displayName: Type.String(),
        publishedDigest: Type.Optional(Type.String()),
        publishedToolNames: Type.Optional(Type.Array(Type.String())),
      }),
    }),
  },
  { ref: 'agent.unpublishedInput' },
)

export type AgentUnpublishedInput = Static<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('agent.unpublished'),
    data: Type.Object(
      {
        agent: Type.Object(
          {
            id: Type.String(),
            displayName: Type.String(),
            publishedDigest: Type.Optional(Type.String()),
            publishedToolNames: Type.Optional(Type.Array(Type.String())),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'agent.unpublished', additionalProperties: false },
)

export type AgentUnpublished = Static<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.upserted'),
    data: Type.Object({
      variable: Type.Object({
        id: Type.String(),
        name: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'variable.upsertedInput' },
)

export type VariableUpsertedInput = Static<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.upserted'),
    data: Type.Object(
      {
        variable: Type.Object(
          {
            id: Type.String(),
            name: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'variable.upserted', additionalProperties: false },
)

export type VariableUpserted = Static<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.deleted'),
    data: Type.Object({
      variable: Type.Object({
        id: Type.String(),
        name: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'variable.deletedInput' },
)

export type VariableDeletedInput = Static<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.deleted'),
    data: Type.Object(
      {
        variable: Type.Object(
          {
            id: Type.String(),
            name: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'variable.deleted', additionalProperties: false },
)

export type VariableDeleted = Static<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.value.revealed'),
    data: Type.Object({
      variable: Type.Object({
        id: Type.String(),
        name: Type.String(),
        created: Type.String(),
        updated: Type.String(),
      }),
      project: Type.Optional(Type.Object({ displayName: Type.String() })),
    }),
  },
  { ref: 'variable.value.revealedInput' },
)

export type VariableValueRevealedInput = Static<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('variable.value.revealed'),
    data: Type.Object(
      {
        variable: Type.Object(
          {
            id: Type.String(),
            name: Type.String(),
            created: Type.String(),
            updated: Type.String(),
          },
          { additionalProperties: false },
        ),
        project: Type.Optional(
          Type.Object({ displayName: Type.String() }, { additionalProperties: false }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'variable.value.revealed', additionalProperties: false },
)

export type VariableValueRevealed = Static<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.role.updated'),
    data: Type.Object({
      projectRole: Type.Object({
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
        name: Type.String(),
        permissions: Type.Array(Type.String()),
        platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    }),
  },
  { ref: 'project.role.updatedInput' },
)

export type ProjectRoleUpdatedInput = Static<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.role.updated'),
    data: Type.Object(
      {
        projectRole: Type.Object(
          {
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            name: Type.String(),
            permissions: Type.Array(Type.String()),
            platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'project.role.updated', additionalProperties: false },
)

export type ProjectRoleUpdated = Static<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.role.deleted'),
    data: Type.Object({
      projectRole: Type.Object({
        id: Type.String(),
        created: Type.String(),
        updated: Type.String(),
        name: Type.String(),
        permissions: Type.Array(Type.String()),
        platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    }),
  },
  { ref: 'project.role.deletedInput' },
)

export type ProjectRoleDeletedInput = Static<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.role.deleted'),
    data: Type.Object(
      {
        projectRole: Type.Object(
          {
            id: Type.String(),
            created: Type.String(),
            updated: Type.String(),
            name: Type.String(),
            permissions: Type.Array(Type.String()),
            platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'project.role.deleted', additionalProperties: false },
)

export type ProjectRoleDeleted = Static<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.replaced'),
    data: Type.Object({
      sourceActivepiecesVersion: Type.String(),
      applied: Type.Object({
        flowsCreated: Type.Number(),
        flowsUpdated: Type.Number(),
        flowsDeleted: Type.Number(),
        flowsUnchanged: Type.Number(),
        tablesCreated: Type.Number(),
        tablesUpdated: Type.Number(),
        tablesDeleted: Type.Number(),
        tablesUnchanged: Type.Number(),
        foldersCreated: Type.Number(),
        foldersUpdated: Type.Number(),
        foldersDeleted: Type.Number(),
        foldersUnchanged: Type.Number(),
        connectionsCreated: Type.Number(),
        connectionsUpdated: Type.Number(),
        connectionsUnchanged: Type.Number(),
      }),
      failedCount: Type.Number(),
      outcome: Type.Union([Type.Literal('SUCCESS'), Type.Literal('PARTIAL_FAILURE')]),
      durationMs: Type.Number(),
    }),
  },
  { ref: 'project.replacedInput' },
)

export type ProjectReplacedInput = Static<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = Type.Object(
  {
    id: Type.String(),
    created: Type.String(),
    updated: Type.String(),
    platformId: Type.String(),
    projectId: Type.Optional(Type.String()),
    projectDisplayName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    userEmail: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    action: Type.Literal('project.replaced'),
    data: Type.Object(
      {
        sourceActivepiecesVersion: Type.String(),
        applied: Type.Object(
          {
            flowsCreated: Type.Number(),
            flowsUpdated: Type.Number(),
            flowsDeleted: Type.Number(),
            flowsUnchanged: Type.Number(),
            tablesCreated: Type.Number(),
            tablesUpdated: Type.Number(),
            tablesDeleted: Type.Number(),
            tablesUnchanged: Type.Number(),
            foldersCreated: Type.Number(),
            foldersUpdated: Type.Number(),
            foldersDeleted: Type.Number(),
            foldersUnchanged: Type.Number(),
            connectionsCreated: Type.Number(),
            connectionsUpdated: Type.Number(),
            connectionsUnchanged: Type.Number(),
          },
          { additionalProperties: false },
        ),
        failedCount: Type.Number(),
        outcome: Type.Union([Type.Literal('SUCCESS'), Type.Literal('PARTIAL_FAILURE')]),
        durationMs: Type.Number(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'project.replaced', additionalProperties: false },
)

export type ProjectReplaced = Static<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}
