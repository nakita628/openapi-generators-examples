import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EmbeddingInputSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        projectId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    tbValidator('json', Type.Object({ displayName: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/folders/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/folders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ displayName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/folders/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/flows',
    tbValidator(
      'query',
      Type.Object({
        folderId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
        ),
        projectId: Type.String(),
        name: Type.Optional(Type.String()),
        agentExternalIds: Type.Optional(Type.Array(Type.String())),
        versionState: Type.Optional(Type.Union([Type.Literal('LOCKED'), Type.Literal('DRAFT')])),
        connectionExternalIds: Type.Optional(Type.Array(Type.String())),
        externalIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows',
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String(),
        folderId: Type.Optional(Type.String()),
        folderName: Type.Optional(Type.String()),
        projectId: Type.String(),
        templateId: Type.Optional(Type.String()),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator('query', Type.Object({ versionId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Union([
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
                  Type.Literal('INSIDE_BRANCH'),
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
                  Type.Literal('INSIDE_BRANCH'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator('query', Type.Object({ versionId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String(),
        flowVersionId: Type.String(),
        stepName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    tbValidator(
      'query',
      Type.Object({
        flowId: Type.String(),
        flowVersionId: Type.String(),
        stepName: Type.String(),
        projectId: Type.String(),
        type: Type.Union([Type.Literal('INPUT'), Type.Literal('OUTPUT')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs',
    tbValidator(
      'query',
      Type.Object({
        flowId: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
        tags: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(
          Type.Array(
            Type.Union([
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
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
        projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        failedStepName: Type.Optional(Type.String()),
        flowRunIds: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
        includeArchived: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/count-by-status',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        flowRunIds: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
        excludeFlowRunIds: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
        status: Type.Optional(
          Type.Array(Type.Union([Type.Literal('PAUSED'), Type.Literal('QUEUED')])),
        ),
        flowId: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
        createdAfter: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        projectId: Type.String(),
        scope: Type.Optional(Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')])),
        pieceName: Type.Optional(Type.Array(Type.String())),
        displayName: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections',
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('SECRET_TEXT'),
            value: Type.Object({
              type: Type.Literal('SECRET_TEXT'),
              secret_text: Type.String({ minLength: 1 }),
            }),
          },
          { description: 'Secret Text' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              client_secret: Type.String({ minLength: 1 }),
              grant_type: Type.Optional(
                Type.Union([
                  Type.Literal('authorization_code'),
                  Type.Literal('client_credentials'),
                ]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              redirect_url: Type.String({ minLength: 1 }),
              type: Type.Literal('OAUTH2'),
            }),
          },
          { description: 'OAuth2' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('CLOUD_OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('CLOUD_OAUTH2'),
            }),
          },
          { description: 'Cloud OAuth2' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('PLATFORM_OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('PLATFORM_OAUTH2'),
              redirect_url: Type.String({ minLength: 1 }),
            }),
          },
          { description: 'Platform OAuth2' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('BASIC_AUTH'),
            value: Type.Object({
              username: Type.String({ minLength: 1 }),
              password: Type.String({ minLength: 1 }),
              type: Type.Literal('BASIC_AUTH'),
            }),
          },
          { description: 'Basic Auth' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('CUSTOM_AUTH'),
            value: Type.Object({
              type: Type.Literal('CUSTOM_AUTH'),
              props: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            }),
          },
          { description: 'Custom Auth' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('NO_AUTH'),
            value: Type.Object({ type: Type.Literal('NO_AUTH') }),
          },
          { description: 'No Auth' },
        ),
        Type.Object(
          {
            externalId: Type.String(),
            displayName: Type.String(),
            pieceName: Type.String(),
            projectId: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('PLACEHOLDER'),
          },
          { description: 'Placeholder' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({ minLength: 1 }),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/app-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/owners',
    tbValidator('query', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/replace',
    tbValidator(
      'json',
      Type.Object({
        sourceAppConnectionId: Type.String(),
        targetAppConnectionId: Type.String(),
        projectId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    tbValidator(
      'json',
      Type.Object({
        pieceName: Type.String(),
        pieceVersion: Type.Optional(Type.String()),
        projectId: Type.Optional(Type.String()),
        clientId: Type.String(),
        redirectUrl: Type.String(),
        props: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables',
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String(),
        name: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1 }),
        value: Type.String({ minLength: 1 }),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(Type.String({ minLength: 1 })),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    tbValidator('param', Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    tbValidator('param', Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator('json', Type.Object({ disabledTools: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mcp-server', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-server',
    tbValidator('json', Type.Object({ disabledTools: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/mcp-server/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-oauth/approve',
    tbValidator(
      'json',
      Type.Object({ authRequestId: Type.String(), projectId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    tbValidator('param', Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Literal('MCP'),
        toolName: Type.String({ minLength: 1 }),
        serverUrl: Type.String({ format: 'uri' }),
        protocol: Type.Union([
          Type.Literal('sse'),
          Type.Literal('streamable-http'),
          Type.Literal('http'),
        ]),
        auth: Type.Union([
          Type.Object({ type: Type.Literal('none') }),
          Type.Object({ type: Type.Literal('access_token'), accessToken: Type.String() }),
          Type.Object({
            type: Type.Literal('api_key'),
            apiKey: Type.String(),
            apiKeyHeader: Type.String(),
          }),
          Type.Object({
            type: Type.Literal('headers'),
            headers: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        externalId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')])),
        platformRole: Type.Optional(
          Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
        ),
        externalId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
        projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        status: Type.Optional(Type.Union([Type.Literal('PENDING'), Type.Literal('ACCEPTED')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user-invitations',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          type: Type.Literal('PROJECT'),
          email: Type.String(),
          projectId: Type.String(),
          projectRole: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('PLATFORM'),
          email: Type.String(),
          platformRole: Type.Union([
            Type.Literal('ADMIN'),
            Type.Literal('MEMBER'),
            Type.Literal('OPERATOR'),
          ]),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user-invitations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/worker-machines/queue-metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/tables/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        trigger: Type.Optional(
          Type.Union([Type.Literal('ON_NEW_RECORD'), Type.Literal('ON_UPDATE_RECORD')]),
        ),
        status: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
        folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        externalIds: Type.Optional(Type.Array(Type.String())),
        folderId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/template',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    tbValidator(
      'query',
      Type.Object({ projectId: Type.String(), folderId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tables/:id/export', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tables/:id/webhooks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        events: Type.Array(
          Type.Union([
            Type.Literal('RECORD_CREATED'),
            Type.Literal('RECORD_UPDATED'),
            Type.Literal('RECORD_DELETED'),
          ]),
        ),
        webhookUrl: Type.String(),
        flowId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    tbValidator('param', Type.Object({ id: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        cells: Type.Optional(
          Type.Array(
            Type.Object({
              fieldId: Type.String(),
              value: Type.Union([Type.String(), Type.Null()]),
            }),
          ),
        ),
        tableId: Type.String(),
        agentUpdate: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/records',
    tbValidator(
      'query',
      Type.Object({
        tableId: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        filters: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('eq'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('neq'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('gt'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('gte'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('lt'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('lte'),
                value: Type.String(),
              }),
              Type.Object({
                fieldId: Type.String(),
                operator: Type.Literal('co'),
                value: Type.String(),
              }),
              Type.Object({ fieldId: Type.String(), operator: Type.Literal('exists') }),
              Type.Object({ fieldId: Type.String(), operator: Type.Literal('not_exists') }),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/records',
    tbValidator('json', Type.Object({ tableId: Type.String(), ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files',
    tbValidator('query', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files',
    tbValidator('json', Type.Object({ fileId: Type.String(), displayName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    tbValidator('query', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Object({
          filename: Type.String(),
          data: Type.Any(),
          type: Type.Literal('file'),
          mimetype: Type.Optional(Type.String()),
        }),
        displayName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        chunks: Type.Array(
          Type.Object({
            id: Type.Optional(Type.String()),
            content: Type.Optional(Type.String()),
            embedding: Type.Optional(Type.Array(Type.Number(), { minItems: 768, maxItems: 768 })),
            chunkIndex: Type.Optional(Type.Number()),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        embedded: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    tbValidator(
      'json',
      Type.Object({
        knowledgeBaseFileIds: Type.Array(Type.String()),
        queryEmbedding: Type.Array(Type.Number(), { minItems: 768, maxItems: 768 }),
        limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 5 })),
        similarityThreshold: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/templates/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.String(),
              color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
              icon: Type.Optional(Type.String()),
            }),
          ),
        ),
        blogUrl: Type.Optional(Type.String()),
        metadata: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')])),
        categories: Type.Optional(Type.Array(Type.String())),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/templates/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/templates/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/templates',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('OFFICIAL'), Type.Literal('SHARED'), Type.Literal('CUSTOM')]),
        ),
        pieces: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        category: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        summary: Type.String(),
        description: Type.String(),
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.String(),
              color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
              icon: Type.Optional(Type.String()),
            }),
          ),
        ),
        blogUrl: Type.Optional(Type.String()),
        metadata: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            Type.Null(),
          ]),
        ),
        author: Type.String(),
        categories: Type.Array(Type.String()),
        type: Type.Union([
          Type.Literal('OFFICIAL'),
          Type.Literal('SHARED'),
          Type.Literal('CUSTOM'),
        ]),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    tbValidator(
      'query',
      Type.Object({
        externalId: Type.Optional(Type.String()),
        externalUserId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        displayName: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(Type.Union([Type.Literal('TEAM'), Type.Literal('PERSONAL')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({ pattern: '^[^./]+$' }),
        externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        metadata: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            Type.Null(),
          ]),
        ),
        maxConcurrentJobs: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        globalConnectionExternalIds: Type.Optional(Type.Array(Type.String())),
        alertReceiverEmail: Type.Optional(
          Type.Union([
            Type.String({
              format: 'email',
              pattern:
                "^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        releasesEnabled: Type.Optional(Type.Boolean()),
        displayName: Type.Optional(Type.String({ pattern: '^[^./]+$' })),
        externalId: Type.Optional(Type.String()),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
        icon: Type.Optional(
          Type.Object({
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
        ),
        plan: Type.Optional(
          Type.Object({
            pieces: Type.Optional(Type.Array(Type.String())),
            piecesFilterType: Type.Optional(
              Type.Union([Type.Literal('NONE'), Type.Literal('ALLOWED')]),
            ),
          }),
        ),
        globalConnectionExternalIds: Type.Optional(Type.Array(Type.String())),
        maxConcurrentJobs: Type.Optional(
          Type.Union([
            Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/projects/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/project-members',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        projectRoleId: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/project-members/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pieces',
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            packageType: Type.Literal('ARCHIVE'),
            scope: Type.Literal('PLATFORM'),
            pieceName: Type.String({ minLength: 1 }),
            pieceVersion: Type.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
            pieceArchive: Type.Object({
              filename: Type.String(),
              data: Type.Any(),
              type: Type.Literal('file'),
              mimetype: Type.Optional(Type.String()),
            }),
          },
          { description: 'Private Piece' },
        ),
        Type.Object(
          {
            packageType: Type.Literal('REGISTRY'),
            scope: Type.Literal('PLATFORM'),
            pieceName: Type.String({ minLength: 1 }),
            pieceVersion: Type.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
          },
          { description: 'NPM Piece' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/git-repos',
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String({ minLength: 1 }),
        remoteUrl: Type.String({ pattern: '^git@[A-Za-z0-9.-]+:[A-Za-z0-9._/-]+(\\.git)?$' }),
        branch: Type.String({ pattern: '^(?!-)[A-Za-z0-9._/-]{1,255}$' }),
        branchType: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('DEVELOPMENT')]),
        sshPrivateKey: Type.String({ minLength: 1 }),
        slug: Type.String({ pattern: '^(?!\\.{1,2}$)[A-Za-z0-9._-]{1,128}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-destinations',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-roles/:id/project-members',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/project-releases',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          type: Type.Literal('ROLLBACK'),
          name: Type.String(),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          projectId: Type.String(),
          projectReleaseId: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('PROJECT'),
          name: Type.String(),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          projectId: Type.String(),
          targetProjectId: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('GIT'),
          name: Type.String(),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          projectId: Type.String(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-connections',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        scope: Type.Optional(Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')])),
        pieceName: Type.Optional(Type.Array(Type.String())),
        displayName: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('SECRET_TEXT'),
          value: Type.Object({
            type: Type.Literal('SECRET_TEXT'),
            secret_text: Type.String({ minLength: 1 }),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('OAUTH2'),
          value: Type.Object({
            client_id: Type.String({ minLength: 1 }),
            code: Type.String({ minLength: 1 }),
            code_challenge: Type.Optional(Type.String()),
            scope: Type.String(),
            authorization_method: Type.Optional(
              Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
            ),
            client_secret: Type.String({ minLength: 1 }),
            grant_type: Type.Optional(
              Type.Union([Type.Literal('authorization_code'), Type.Literal('client_credentials')]),
            ),
            props: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            redirect_url: Type.String({ minLength: 1 }),
            type: Type.Literal('OAUTH2'),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('CLOUD_OAUTH2'),
          value: Type.Object({
            client_id: Type.String({ minLength: 1 }),
            code: Type.String({ minLength: 1 }),
            code_challenge: Type.Optional(Type.String()),
            scope: Type.String(),
            authorization_method: Type.Optional(
              Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
            ),
            props: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            type: Type.Literal('CLOUD_OAUTH2'),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('PLATFORM_OAUTH2'),
          value: Type.Object({
            client_id: Type.String({ minLength: 1 }),
            code: Type.String({ minLength: 1 }),
            code_challenge: Type.Optional(Type.String()),
            scope: Type.String(),
            authorization_method: Type.Optional(
              Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
            ),
            props: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            type: Type.Literal('PLATFORM_OAUTH2'),
            redirect_url: Type.String({ minLength: 1 }),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('BASIC_AUTH'),
          value: Type.Object({
            username: Type.String({ minLength: 1 }),
            password: Type.String({ minLength: 1 }),
            type: Type.Literal('BASIC_AUTH'),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('CUSTOM_AUTH'),
          value: Type.Object({
            type: Type.Literal('CUSTOM_AUTH'),
            props: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          displayName: Type.String(),
          pieceName: Type.String(),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          pieceVersion: Type.Optional(Type.String()),
          type: Type.Literal('NO_AUTH'),
          value: Type.Object({ type: Type.Literal('NO_AUTH') }),
          scope: Type.Literal('PLATFORM'),
          projectIds: Type.Array(Type.String()),
          externalId: Type.Optional(Type.String()),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({ minLength: 1 }),
        projectIds: Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
        preSelectForNewProjects: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-subdomain/allowed-embed-origins',
    tbValidator('json', EmbeddingInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations',
    tbValidator(
      'json',
      Type.Object({
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        modelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        modelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/conversations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        content: Type.String({ maxLength: 51200 }),
        files: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.String({ minLength: 1, maxLength: 255 }),
              mimeType: Type.Union([
                Type.Literal('image/png'),
                Type.Literal('image/jpeg'),
                Type.Literal('image/gif'),
                Type.Literal('image/webp'),
                Type.Literal('text/plain'),
                Type.Literal('text/csv'),
                Type.Literal('text/markdown'),
                Type.Literal('application/json'),
                Type.Literal('application/pdf'),
              ]),
              data: Type.String({ maxLength: 13981014 }),
            }),
            { maxItems: 10 },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    tbValidator('param', Type.Object({ gateId: Type.String() })),
    tbValidator('json', Type.Object({ approved: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    tbValidator(
      'json',
      Type.Object({
        isProductTelemetryEnabled: Type.Optional(Type.Boolean()),
        isInfraSetupTelemetryEnabled: Type.Optional(Type.Boolean()),
        maxBarrierSignals: Type.Optional(Type.Integer({ minimum: 1, maximum: 10000 })),
        aiSpecificModelsVisible: Type.Optional(Type.Boolean()),
        defaultChatModel: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Object({ type: Type.Literal('tier'), tierId: Type.String() }),
              Type.Object({
                type: Type.Literal('model'),
                provider: Type.Union([
                  Type.Literal('openai'),
                  Type.Literal('openrouter'),
                  Type.Literal('anthropic'),
                  Type.Literal('azure'),
                  Type.Literal('google'),
                  Type.Literal('activepieces'),
                  Type.Literal('cloudflare-gateway'),
                  Type.Literal('custom'),
                  Type.Literal('bedrock'),
                  Type.Literal('vertex'),
                  Type.Literal('mistral'),
                  Type.Literal('xai'),
                  Type.Literal('deepseek'),
                  Type.Literal('zai'),
                  Type.Literal('qwen'),
                  Type.Literal('minimax'),
                  Type.Literal('moonshot'),
                  Type.Literal('meta'),
                  Type.Literal('nvidia'),
                ]),
                providerConfigId: Type.String(),
                modelId: Type.String(),
              }),
            ]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-providers/configs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-providers/configs/:id/models',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    tbValidator(
      'query',
      Type.Object({
        surface: Type.Union([Type.Literal('flow'), Type.Literal('agent'), Type.Literal('chat')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('openai'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('openrouter'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('anthropic'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('azure'),
          config: Type.Object({
            resourceName: Type.String(),
            apiVersion: Type.Optional(Type.String()),
          }),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('google'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('cloudflare-gateway'),
          config: Type.Object({
            accountId: Type.String(),
            gatewayId: Type.String(),
            models: Type.Array(
              Type.Object({
                modelId: Type.String(),
                modelName: Type.String(),
                modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
              }),
            ),
            vertexProject: Type.Optional(Type.String()),
            vertexRegion: Type.Optional(Type.String()),
          }),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('custom'),
          config: Type.Object({
            apiKeyHeader: Type.String(),
            baseUrl: Type.String(),
            models: Type.Array(
              Type.Object({
                modelId: Type.String(),
                modelName: Type.String(),
                modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
              }),
            ),
            defaultHeaders: Type.Optional(
              Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
            ),
            apiStyle: Type.Optional(Type.Union([Type.Literal('chat'), Type.Literal('responses')])),
          }),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('activepieces'),
          config: Type.Object({}),
          auth: Type.Object(
            { apiKey: Type.String(), apiKeyHash: Type.String() },
            { additionalProperties: false },
          ),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('bedrock'),
          config: Type.Object({ region: Type.String({ minLength: 1 }) }),
          auth: Type.Object(
            {
              accessKeyId: Type.String({ minLength: 1 }),
              secretAccessKey: Type.String({ minLength: 1 }),
              sessionToken: Type.Optional(Type.String()),
            },
            { additionalProperties: false },
          ),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('vertex'),
          config: Type.Object({
            project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
            region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
            models: Type.Array(
              Type.Object({
                modelId: Type.String(),
                modelName: Type.String(),
                modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
              }),
            ),
          }),
          auth: Type.Object(
            { serviceAccountJson: Type.String({ minLength: 1 }) },
            { additionalProperties: false },
          ),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('mistral'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('xai'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('deepseek'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('zai'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('qwen'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('minimax'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('moonshot'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('meta'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          provider: Type.Literal('nvidia'),
          config: Type.Object({}),
          auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id/recheck',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({ minLength: 1 }),
        config: Type.Optional(
          Type.Union([
            Type.Object({
              apiKeyHeader: Type.String(),
              baseUrl: Type.String(),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
              defaultHeaders: Type.Optional(
                Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
              ),
              apiStyle: Type.Optional(
                Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
              ),
            }),
            Type.Object({
              accountId: Type.String(),
              gatewayId: Type.String(),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
              vertexProject: Type.Optional(Type.String()),
              vertexRegion: Type.Optional(Type.String()),
            }),
            Type.Object({ resourceName: Type.String(), apiVersion: Type.Optional(Type.String()) }),
            Type.Object({
              project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
              region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
            }),
            Type.Object({ region: Type.String({ minLength: 1 }) }),
            Type.Object({}),
            Type.Object({}),
            Type.Object({}),
            Type.Object({}),
            Type.Object({}),
            Type.Object({}),
            Type.Object({}),
          ]),
        ),
        auth: Type.Optional(
          Type.Union([
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            Type.Object(
              { apiKey: Type.String(), apiKeyHash: Type.String() },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                accessKeyId: Type.String({ minLength: 1 }),
                secretAccessKey: Type.String({ minLength: 1 }),
                sessionToken: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              { serviceAccountJson: Type.String({ minLength: 1 }) },
              { additionalProperties: false },
            ),
            Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          ]),
        ),
        enabledForChat: Type.Optional(Type.Boolean()),
        modelScope: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('selected')])),
        modelIds: Type.Optional(Type.Array(Type.String())),
        projectScope: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('selected'), Type.Literal('except')]),
        ),
        projectIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ai-providers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/platform-model-tiers/admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/platform-model-tiers',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 40 }),
        emoji: Type.String({
          pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
          minLength: 1,
          maxLength: 16,
        }),
        description: Type.Optional(Type.Union([Type.String({ maxLength: 120 }), Type.Null()])),
        entries: Type.Array(
          Type.Object({
            configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            modelId: Type.String({ minLength: 1, maxLength: 256 }),
          }),
          { minItems: 1, maxItems: 5 },
        ),
        thinkingBudget: Type.Optional(
          Type.Union([Type.Integer({ minimum: -9007199254740991, maximum: 64000 }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    tbValidator(
      'json',
      Type.Object({
        tierIds: Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), { minItems: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 40 })),
        emoji: Type.Optional(
          Type.String({
            pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
            minLength: 1,
            maxLength: 16,
          }),
        ),
        description: Type.Optional(Type.Union([Type.String({ maxLength: 120 }), Type.Null()])),
        entries: Type.Optional(
          Type.Array(
            Type.Object({
              configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
              modelId: Type.String({ minLength: 1, maxLength: 256 }),
            }),
            { minItems: 1, maxItems: 5 },
          ),
        ),
        thinkingBudget: Type.Optional(
          Type.Union([Type.Integer({ minimum: -9007199254740991, maximum: 64000 }), Type.Null()]),
        ),
        isDefault: Type.Optional(Type.Literal(true)),
        isFast: Type.Optional(Type.Literal(true)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    tbValidator(
      'query',
      Type.Object({ replacedBy: Type.Optional(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-tools',
    tbValidator(
      'json',
      Type.Object({
        capability: Type.Union([
          Type.Literal('WEB_SEARCH'),
          Type.Literal('WEB_SCRAPING'),
          Type.Literal('IMAGE_GENERATION'),
          Type.Literal('EMBEDDINGS'),
        ]),
        provider: Type.Union([
          Type.Literal('tavily'),
          Type.Literal('firecrawl'),
          Type.Literal('apify'),
          Type.Literal('fal'),
          Type.Literal('ai_provider'),
        ]),
        auth: Type.Optional(Type.Object({ apiKey: Type.String({ minLength: 1 }) })),
        config: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
        enabled: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        provider: Type.Optional(
          Type.Union([
            Type.Literal('tavily'),
            Type.Literal('firecrawl'),
            Type.Literal('apify'),
            Type.Literal('fal'),
            Type.Literal('ai_provider'),
          ]),
        ),
        auth: Type.Optional(Type.Object({ apiKey: Type.String({ minLength: 1 }) })),
        config: Type.Optional(
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        ),
        enabled: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-tools/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-usage/overview',
    tbValidator(
      'query',
      Type.Object({
        period: Type.Union([
          Type.Literal('1h'),
          Type.Literal('6h'),
          Type.Literal('12h'),
          Type.Literal('24h'),
          Type.Literal('7d'),
          Type.Literal('30d'),
          Type.Literal('90d'),
          Type.Literal('this-month'),
          Type.Literal('last-month'),
        ]),
        scope: Type.Union([
          Type.Literal('all'),
          Type.Literal('production'),
          Type.Literal('testing'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items',
    tbValidator(
      'query',
      Type.Object({
        period: Type.Union([
          Type.Literal('1h'),
          Type.Literal('6h'),
          Type.Literal('12h'),
          Type.Literal('24h'),
          Type.Literal('7d'),
          Type.Literal('30d'),
          Type.Literal('90d'),
          Type.Literal('this-month'),
          Type.Literal('last-month'),
        ]),
        scope: Type.Union([
          Type.Literal('all'),
          Type.Literal('production'),
          Type.Literal('testing'),
        ]),
        dimension: Type.Union([
          Type.Literal('project'),
          Type.Literal('flow'),
          Type.Literal('agent'),
          Type.Literal('user'),
          Type.Literal('key'),
          Type.Literal('model'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    tbValidator(
      'param',
      Type.Object({
        dimension: Type.Union([
          Type.Literal('project'),
          Type.Literal('flow'),
          Type.Literal('agent'),
          Type.Literal('user'),
          Type.Literal('key'),
          Type.Literal('model'),
        ]),
        id: Type.String({ minLength: 1, maxLength: 512 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        period: Type.Union([
          Type.Literal('1h'),
          Type.Literal('6h'),
          Type.Literal('12h'),
          Type.Literal('24h'),
          Type.Literal('7d'),
          Type.Literal('30d'),
          Type.Literal('90d'),
          Type.Literal('this-month'),
          Type.Literal('last-month'),
        ]),
        scope: Type.Union([
          Type.Literal('all'),
          Type.Literal('production'),
          Type.Literal('testing'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
