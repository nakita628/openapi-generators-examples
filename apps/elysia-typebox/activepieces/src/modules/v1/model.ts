import { t, type UnwrapSchema } from 'elysia'
import {
  AppConnectionSchema,
  ProjectSchema,
  UserSchema,
  UserInvitationSchema,
  VariableSchema,
} from '../../components/schemas'

export const V1Model = {
  getV1FoldersQuery: t.Object({
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    projectId: t.String(),
  }),
  postV1FoldersBody: t.Object({ displayName: t.String(), projectId: t.String() }),
  getV1FoldersByIdParams: t.Object({ id: t.String() }),
  postV1FoldersByIdParams: t.Object({ id: t.String() }),
  postV1FoldersByIdBody: t.Object({ displayName: t.String() }),
  deleteV1FoldersByIdParams: t.Object({ id: t.String() }),
  getV1FlowsQuery: t.Object({
    folderId: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    status: t.Optional(t.Array(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }))),
    projectId: t.String(),
    name: t.Optional(t.String()),
    agentExternalIds: t.Optional(t.Array(t.String())),
    versionState: t.Optional(t.UnionEnum(['LOCKED', 'DRAFT'], { default: undefined })),
    connectionExternalIds: t.Optional(t.Array(t.String())),
    externalIds: t.Optional(t.Array(t.String())),
  }),
  getV1FlowsResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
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
            version: t.Object(
              {
                id: t.String(),
                created: t.String(),
                updated: t.String(),
                flowId: t.String(),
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
                updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
                valid: t.Boolean(),
                schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
                agentIds: t.Array(t.String()),
                state: t.UnionEnum(['LOCKED', 'DRAFT'], { default: undefined }),
                connectionIds: t.Array(t.String()),
                backupFiles: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
                notes: t.Array(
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
              },
              { additionalProperties: false },
            ),
            triggerSource: t.Optional(
              t.Object(
                {
                  schedule: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          type: t.Literal('CRON_EXPRESSION'),
                          cronExpression: t.String(),
                          timezone: t.String(),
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
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1FlowsBody: t.Object({
    displayName: t.String(),
    folderId: t.Optional(t.String()),
    folderName: t.Optional(t.String()),
    projectId: t.String(),
    templateId: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  postV1FlowsResponse201: t.Object(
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
      version: t.Object(
        {
          id: t.String(),
          created: t.String(),
          updated: t.String(),
          flowId: t.String(),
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
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          valid: t.Boolean(),
          schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
          agentIds: t.Array(t.String()),
          state: t.UnionEnum(['LOCKED', 'DRAFT'], { default: undefined }),
          connectionIds: t.Array(t.String()),
          backupFiles: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
          notes: t.Array(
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
        },
        { additionalProperties: false },
      ),
      triggerSource: t.Optional(
        t.Object(
          {
            schedule: t.Optional(
              t.Union([
                t.Object(
                  {
                    type: t.Literal('CRON_EXPRESSION'),
                    cronExpression: t.String(),
                    timezone: t.String(),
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
    },
    { additionalProperties: false },
  ),
  getV1FlowsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1FlowsByIdQuery: t.Object({ versionId: t.Optional(t.String()) }),
  getV1FlowsByIdResponse200: t.Object(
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
      version: t.Object(
        {
          id: t.String(),
          created: t.String(),
          updated: t.String(),
          flowId: t.String(),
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
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          valid: t.Boolean(),
          schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
          agentIds: t.Array(t.String()),
          state: t.UnionEnum(['LOCKED', 'DRAFT'], { default: undefined }),
          connectionIds: t.Array(t.String()),
          backupFiles: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
          notes: t.Array(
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
        },
        { additionalProperties: false },
      ),
      triggerSource: t.Optional(
        t.Object(
          {
            schedule: t.Optional(
              t.Union([
                t.Object(
                  {
                    type: t.Literal('CRON_EXPRESSION'),
                    cronExpression: t.String(),
                    timezone: t.String(),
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
    },
    { additionalProperties: false },
  ),
  postV1FlowsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1FlowsByIdBody: t.Union([
    t.Object(
      {
        type: t.Literal('MOVE_ACTION'),
        request: t.Object({
          name: t.String(),
          newParentStep: t.String(),
          stepLocationRelativeToNewParent: t.Optional(
            t.UnionEnum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'], { default: undefined }),
          ),
          branchIndex: t.Optional(t.Number()),
        }),
      },
      { description: 'Move Action' },
    ),
    t.Object(
      {
        type: t.Literal('CHANGE_STATUS'),
        request: t.Object({ status: t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }) }),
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
    t.Object({ type: t.Literal('LOCK_FLOW'), request: t.Object({}) }, { description: 'Lock Flow' }),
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
            t.UnionEnum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'], { default: undefined }),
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
  deleteV1FlowsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1FlowsByIdResponse204: t.Not(t.Unknown()),
  getV1FlowsByIdTemplateParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1FlowsByIdTemplateQuery: t.Object({ versionId: t.Optional(t.String()) }),
  getV1FlowsByIdTemplateResponse200: t.Object(
    {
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
  ),
  postV1SampleDataTestStepBody: t.Object({
    projectId: t.String(),
    flowVersionId: t.String(),
    stepName: t.String(),
  }),
  getV1SampleDataQuery: t.Object({
    flowId: t.String(),
    flowVersionId: t.String(),
    stepName: t.String(),
    projectId: t.String(),
    type: t.UnionEnum(['INPUT', 'OUTPUT'], { default: undefined }),
  }),
  getV1FlowRunsQuery: t.Object({
    flowId: t.Optional(t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
    tags: t.Optional(t.Array(t.String())),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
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
      ),
    ),
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    failedStepName: t.Optional(t.String()),
    flowRunIds: t.Optional(t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
    includeArchived: t.Boolean(),
  }),
  getV1FlowRunsResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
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
            failedStep: t.Optional(
              t.Object(
                { name: t.String(), displayName: t.String() },
                { additionalProperties: false },
              ),
            ),
            stepNameToTest: t.Optional(t.String()),
            archivedAt: t.Optional(t.Union([t.String(), t.Null()])),
            stepsCount: t.Optional(t.Number()),
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  getV1FlowRunsCountByStatusQuery: t.Object({
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  getV1FlowRunsCountByStatusResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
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
            count: t.Number(),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getV1FlowRunsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1FlowRunsCancelBody: t.Object({
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
    flowRunIds: t.Optional(t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
    excludeFlowRunIds: t.Optional(t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
    status: t.Optional(t.Array(t.Union([t.Literal('PAUSED'), t.Literal('QUEUED')]))),
    flowId: t.Optional(t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
    createdAfter: t.Optional(t.String()),
    createdBefore: t.Optional(t.String()),
  }),
  getV1AppConnectionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    projectId: t.String(),
    scope: t.Optional(t.UnionEnum(['PROJECT', 'PLATFORM'], { default: undefined })),
    pieceName: t.Optional(t.Array(t.String())),
    displayName: t.Optional(t.String()),
    status: t.Optional(
      t.Array(t.UnionEnum(['ACTIVE', 'MISSING', 'ERROR'], { default: undefined })),
    ),
    limit: t.Optional(t.Number()),
  }),
  getV1AppConnectionsResponse200: t.Object(
    {
      data: t.Array(AppConnectionSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1AppConnectionsBody: t.Union([
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('SECRET_TEXT'),
        value: t.Object({
          type: t.Literal('SECRET_TEXT'),
          secret_text: t.String({ minLength: 1 }),
        }),
      },
      { description: 'Secret Text' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('OAUTH2'),
        value: t.Object({
          client_id: t.String({ minLength: 1 }),
          code: t.String({ minLength: 1 }),
          code_challenge: t.Optional(t.String()),
          scope: t.String(),
          authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
          client_secret: t.String({ minLength: 1 }),
          grant_type: t.Optional(
            t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
          ),
          props: t.Optional(t.Record(t.String(), t.Unknown())),
          redirect_url: t.String({ minLength: 1 }),
          type: t.Literal('OAUTH2'),
        }),
      },
      { description: 'OAuth2' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('CLOUD_OAUTH2'),
        value: t.Object({
          client_id: t.String({ minLength: 1 }),
          code: t.String({ minLength: 1 }),
          code_challenge: t.Optional(t.String()),
          scope: t.String(),
          authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
          props: t.Optional(t.Record(t.String(), t.Unknown())),
          type: t.Literal('CLOUD_OAUTH2'),
        }),
      },
      { description: 'Cloud OAuth2' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('PLATFORM_OAUTH2'),
        value: t.Object({
          client_id: t.String({ minLength: 1 }),
          code: t.String({ minLength: 1 }),
          code_challenge: t.Optional(t.String()),
          scope: t.String(),
          authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
          props: t.Optional(t.Record(t.String(), t.Unknown())),
          type: t.Literal('PLATFORM_OAUTH2'),
          redirect_url: t.String({ minLength: 1 }),
        }),
      },
      { description: 'Platform OAuth2' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('BASIC_AUTH'),
        value: t.Object({
          username: t.String({ minLength: 1 }),
          password: t.String({ minLength: 1 }),
          type: t.Literal('BASIC_AUTH'),
        }),
      },
      { description: 'Basic Auth' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('CUSTOM_AUTH'),
        value: t.Object({
          type: t.Literal('CUSTOM_AUTH'),
          props: t.Record(t.String(), t.Unknown()),
        }),
      },
      { description: 'Custom Auth' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('NO_AUTH'),
        value: t.Object({ type: t.Literal('NO_AUTH') }),
      },
      { description: 'No Auth' },
    ),
    t.Object(
      {
        externalId: t.String(),
        displayName: t.String(),
        pieceName: t.String(),
        projectId: t.String(),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
        pieceVersion: t.Optional(t.String()),
        type: t.Literal('PLACEHOLDER'),
      },
      { description: 'Placeholder' },
    ),
  ]),
  getV1AppConnectionsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1AppConnectionsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1AppConnectionsByIdBody: t.Object({
    displayName: t.String({ minLength: 1 }),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  deleteV1AppConnectionsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1AppConnectionsByIdResponse204: t.Not(t.Unknown()),
  getV1AppConnectionsOwnersQuery: t.Object({ projectId: t.String() }),
  getV1AppConnectionsOwnersResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          { firstName: t.String(), lastName: t.String(), email: t.String() },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1AppConnectionsReplaceBody: t.Object({
    sourceAppConnectionId: t.String(),
    targetAppConnectionId: t.String(),
    projectId: t.String(),
  }),
  postV1AppConnectionsReplaceResponse204: t.Not(t.Unknown()),
  postV1AppConnectionsOauth2AuthorizationUrlBody: t.Object({
    pieceName: t.String(),
    pieceVersion: t.Optional(t.String()),
    projectId: t.Optional(t.String()),
    clientId: t.String(),
    redirectUrl: t.String(),
    props: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  postV1AppConnectionsOauth2AuthorizationUrlResponse200: t.Object(
    { authorizationUrl: t.String(), codeVerifier: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getV1VariablesQuery: t.Object({
    projectId: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    name: t.Optional(t.String()),
  }),
  getV1VariablesResponse200: t.Object(
    {
      data: t.Array(VariableSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1VariablesBody: t.Object({
    projectId: t.String(),
    name: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1 }),
    value: t.String({ minLength: 1 }),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  postV1VariablesByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1VariablesByIdBody: t.Object({
    value: t.Optional(t.String({ minLength: 1 })),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  deleteV1VariablesByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1VariablesByIdResponse204: t.Not(t.Unknown()),
  getV1PlatformsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1PlatformsByIdResponse200: t.Object(
    {
      federatedAuthProviders: t.Optional(
        t.Union([
          t.Object(
            {
              saml: t.Optional(t.Union([t.Object({}, { additionalProperties: false }), t.Null()])),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
      plan: t.Object(
        {
          plan: t.Optional(t.Union([t.String(), t.Null()])),
          includedAiCredits: t.Number(),
          lastFreeAiCreditsRenewalDate: t.Optional(t.Union([t.String(), t.Null()])),
          tablesEnabled: t.Boolean(),
          eventStreamingEnabled: t.Boolean(),
          aiCreditsAutoTopUpState: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
          aiCreditsAutoTopUpThreshold: t.Optional(t.Union([t.Number(), t.Null()])),
          aiCreditsAutoTopUpCreditsToAdd: t.Optional(t.Union([t.Number(), t.Null()])),
          maxAutoTopUpCreditsMonthly: t.Optional(t.Union([t.Number(), t.Null()])),
          environmentsEnabled: t.Boolean(),
          analyticsEnabled: t.Boolean(),
          showPoweredBy: t.Boolean(),
          auditLogEnabled: t.Boolean(),
          embeddingEnabled: t.Boolean(),
          agentsEnabled: t.Boolean(),
          aiProvidersEnabled: t.Boolean(),
          chatEnabled: t.Boolean(),
          managePiecesEnabled: t.Boolean(),
          manageTemplatesEnabled: t.Boolean(),
          customAppearanceEnabled: t.Boolean(),
          teamProjectsLimit: t.UnionEnum(['NONE', 'ONE', 'UNLIMITED'], { default: undefined }),
          projectRolesEnabled: t.Boolean(),
          globalConnectionsEnabled: t.Boolean(),
          customRolesEnabled: t.Boolean(),
          apiKeysEnabled: t.Boolean(),
          ssoEnabled: t.Boolean(),
          secretManagersEnabled: t.Boolean(),
          scimEnabled: t.Boolean(),
          licenseKey: t.Optional(t.Union([t.String(), t.Null()])),
          licenseExpiresAt: t.Optional(t.Union([t.String(), t.Null()])),
          stripeCustomerId: t.Optional(t.Union([t.String(), t.Null()])),
          stripeSubscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
          stripeSubscriptionStatus: t.Optional(t.Union([t.String(), t.Null()])),
          stripeSubscriptionStartDate: t.Optional(t.Union([t.Number(), t.Null()])),
          stripeSubscriptionEndDate: t.Optional(t.Union([t.Number(), t.Null()])),
          stripeSubscriptionCancelDate: t.Optional(t.Union([t.Number(), t.Null()])),
          projectsLimit: t.Optional(t.Union([t.Number(), t.Null()])),
          activeFlowsLimit: t.Optional(t.Union([t.Number(), t.Null()])),
          dedicatedWorkers: t.Optional(
            t.Union([
              t.Object({ trustedEnvironment: t.Boolean() }, { additionalProperties: false }),
              t.Null(),
            ]),
          ),
          canary: t.Boolean(),
          customDomainsEnabled: t.Boolean(),
          workerGroupId: t.Optional(t.Union([t.String(), t.Null()])),
        },
        { additionalProperties: false },
      ),
      usage: t.Optional(
        t.Object(
          {
            totalAiCreditsUsed: t.Number(),
            totalAiCreditsUsedThisMonth: t.Number(),
            aiCreditsRemaining: t.Number(),
            aiCreditsLimit: t.Number(),
            activeFlows: t.Number(),
          },
          { additionalProperties: false },
        ),
      ),
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      ownerId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
      name: t.String(),
      primaryColor: t.String(),
      logoIconUrl: t.String(),
      fullLogoUrl: t.String(),
      favIconUrl: t.String(),
      filteredPieceNames: t.Array(t.String()),
      filteredPieceBehavior: t.UnionEnum(['ALLOWED', 'BLOCKED'], { default: undefined }),
      cloudAuthEnabled: t.Boolean(),
      googleAuthEnabled: t.Boolean(),
      enforceAllowedAuthDomains: t.Boolean(),
      allowedAuthDomains: t.Array(t.String()),
      allowedEmbedOrigins: t.Array(t.String()),
      ssoDomain: t.Optional(t.Union([t.String(), t.Null()])),
      ssoDomainVerification: t.Optional(
        t.Union([
          t.Object(
            {
              status: t.UnionEnum(['PENDING_VERIFICATION', 'VERIFIED'], { default: undefined }),
              record: t.Object(
                { type: t.Literal('TXT'), name: t.String(), value: t.String() },
                { additionalProperties: false },
              ),
              createdAt: t.String(),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
      emailAuthEnabled: t.Boolean(),
      pinnedPieces: t.Array(t.String()),
    },
    { additionalProperties: false },
  ),
  getV1ProjectsByProjectIdMcpServerParams: t.Object({
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  }),
  postV1ProjectsByProjectIdMcpServerParams: t.Object({
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  }),
  postV1ProjectsByProjectIdMcpServerBody: t.Object({
    disabledTools: t.Optional(t.Array(t.String())),
  }),
  postV1ProjectsByProjectIdMcpServerRotateParams: t.Object({ projectId: t.String() }),
  postV1McpServerBody: t.Object({ disabledTools: t.Optional(t.Array(t.String())) }),
  postV1McpOauthApproveBody: t.Object({
    authRequestId: t.String(),
    projectId: t.Optional(t.String()),
  }),
  postV1ProjectsByProjectIdAgentToolsMcpValidateParams: t.Object({
    projectId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  }),
  postV1ProjectsByProjectIdAgentToolsMcpValidateBody: t.Object({
    type: t.Literal('MCP'),
    toolName: t.String({ minLength: 1 }),
    serverUrl: t.String({ format: 'uri' }),
    protocol: t.UnionEnum(['sse', 'streamable-http', 'http'], { default: undefined }),
    auth: t.Union([
      t.Object({ type: t.Literal('none') }),
      t.Object({ type: t.Literal('access_token'), accessToken: t.String() }),
      t.Object({ type: t.Literal('api_key'), apiKey: t.String(), apiKeyHeader: t.String() }),
      t.Object({ type: t.Literal('headers'), headers: t.Record(t.String(), t.String()) }),
    ]),
  }),
  getV1UsersQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    externalId: t.Optional(t.String()),
  }),
  getV1UsersResponse200: t.Object(
    {
      data: t.Array(UserSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  getV1UsersByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1UsersByIdResponse200: t.Object(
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
      badges: t.Array(
        t.Object({ name: t.String(), created: t.String() }, { additionalProperties: false }),
      ),
    },
    { additionalProperties: false },
  ),
  postV1UsersByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1UsersByIdBody: t.Object({
    status: t.Optional(t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })),
    platformRole: t.Optional(t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined })),
    externalId: t.Optional(t.String()),
  }),
  deleteV1UsersByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1UsersByIdResponse204: t.Not(t.Unknown()),
  getV1UserInvitationsQuery: t.Object({
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    type: t.UnionEnum(['PLATFORM', 'PROJECT'], { default: undefined }),
    projectId: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.UnionEnum(['PENDING', 'ACCEPTED'], { default: undefined })),
  }),
  getV1UserInvitationsResponse200: t.Object(
    {
      data: t.Array(UserInvitationSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1UserInvitationsBody: t.Union([
    t.Object({
      type: t.Literal('PROJECT'),
      email: t.String(),
      projectId: t.String(),
      projectRole: t.String(),
    }),
    t.Object({
      type: t.Literal('PLATFORM'),
      email: t.String(),
      platformRole: t.UnionEnum(['ADMIN', 'MEMBER', 'OPERATOR'], { default: undefined }),
    }),
  ]),
  postV1UserInvitationsResponse201: t.Object(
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
      link: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
  deleteV1UserInvitationsByIdParams: t.Object({ id: t.String() }),
  deleteV1UserInvitationsByIdResponse204: t.Not(t.Unknown()),
  getV1WorkerMachinesQueueMetricsResponse200: t.Object(
    {
      queues: t.Array(
        t.Object(
          { name: t.String(), waiting: t.Number(), active: t.Number() },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getV1TablesByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1TablesByIdResponse200: t.Object(
    {
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      name: t.String(),
      folderId: t.Optional(t.Union([t.String(), t.Null()])),
      projectId: t.String(),
      externalId: t.String(),
      status: t.Optional(
        t.Union([t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }), t.Null()]),
      ),
      trigger: t.Optional(
        t.Union([
          t.UnionEnum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'], { default: undefined }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  postV1TablesByIdParams: t.Object({ id: t.String() }),
  postV1TablesByIdBody: t.Object({
    name: t.Optional(t.String()),
    trigger: t.Optional(t.UnionEnum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'], { default: undefined })),
    status: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
    folderId: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  deleteV1TablesByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1TablesByIdResponse204: t.Not(t.Unknown()),
  getV1TablesQuery: t.Object({
    projectId: t.String(),
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    externalIds: t.Optional(t.Array(t.String())),
    folderId: t.Optional(t.String()),
  }),
  getV1TablesResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            name: t.String(),
            folderId: t.Optional(t.Union([t.String(), t.Null()])),
            projectId: t.String(),
            externalId: t.String(),
            status: t.Optional(
              t.Union([t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined }), t.Null()]),
            ),
            trigger: t.Optional(
              t.Union([
                t.UnionEnum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'], { default: undefined }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  getV1TablesByIdTemplateParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  getV1TablesByIdTemplateResponse200: t.Object(
    {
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
  ),
  getV1TablesCountQuery: t.Object({ projectId: t.String(), folderId: t.Optional(t.String()) }),
  getV1TablesCountResponse200: t.Number(),
  getV1TablesByIdExportParams: t.Object({ id: t.String() }),
  getV1TablesByIdExportResponse200: t.Object(
    {
      fields: t.Array(
        t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
      ),
      rows: t.Array(t.Record(t.String(), t.String())),
      name: t.String(),
    },
    { additionalProperties: false },
  ),
  postV1TablesByIdWebhooksParams: t.Object({ id: t.String() }),
  postV1TablesByIdWebhooksBody: t.Object({
    events: t.Array(
      t.UnionEnum(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'], { default: undefined }),
    ),
    webhookUrl: t.String(),
    flowId: t.String(),
  }),
  deleteV1TablesByIdWebhooksByWebhookIdParams: t.Object({ id: t.String(), webhookId: t.String() }),
  postV1TablesByIdClearParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1TablesByIdClearResponse204: t.Not(t.Unknown()),
  postV1RecordsByIdParams: t.Object({ id: t.String() }),
  postV1RecordsByIdBody: t.Object({
    cells: t.Optional(
      t.Array(t.Object({ fieldId: t.String(), value: t.Union([t.String(), t.Null()]) })),
    ),
    tableId: t.String(),
    agentUpdate: t.Optional(t.Boolean()),
  }),
  postV1RecordsByIdResponse200: t.Object(
    {
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      tableId: t.String(),
      projectId: t.String(),
      cells: t.Record(
        t.String(),
        t.Object(
          { updated: t.String(), created: t.String(), value: t.Unknown(), fieldName: t.String() },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getV1RecordsQuery: t.Object({
    tableId: t.String(),
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    filters: t.Optional(
      t.Array(
        t.Union([
          t.Object({ fieldId: t.String(), operator: t.Literal('eq'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('neq'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('gt'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('gte'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('lt'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('lte'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('co'), value: t.String() }),
          t.Object({ fieldId: t.String(), operator: t.Literal('exists') }),
          t.Object({ fieldId: t.String(), operator: t.Literal('not_exists') }),
        ]),
      ),
    ),
  }),
  getV1RecordsResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            tableId: t.String(),
            projectId: t.String(),
            cells: t.Record(
              t.String(),
              t.Object(
                {
                  updated: t.String(),
                  created: t.String(),
                  value: t.Unknown(),
                  fieldName: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  deleteV1RecordsBody: t.Object({ tableId: t.String(), ids: t.Array(t.String()) }),
  deleteV1RecordsResponse200: t.Array(
    t.Object(
      {
        id: t.String(),
        created: t.String(),
        updated: t.String(),
        tableId: t.String(),
        projectId: t.String(),
        cells: t.Record(
          t.String(),
          t.Object(
            { updated: t.String(), created: t.String(), value: t.Unknown(), fieldName: t.String() },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  getV1KnowledgeBaseFilesQuery: t.Object({ projectId: t.String() }),
  postV1KnowledgeBaseFilesBody: t.Object({ fileId: t.String(), displayName: t.String() }),
  postV1KnowledgeBaseFilesResponse201: t.Object(
    { id: t.String() },
    { additionalProperties: false },
  ),
  postV1KnowledgeBaseFilesUploadQuery: t.Object({ projectId: t.String() }),
  postV1KnowledgeBaseFilesUploadBody: t.Form({
    file: t.Form({
      filename: t.String(),
      data: t.Unknown(),
      type: t.Literal('file'),
      mimetype: t.Optional(t.String()),
    }),
    displayName: t.String(),
  }),
  deleteV1KnowledgeBaseFilesByIdParams: t.Object({ id: t.String() }),
  deleteV1KnowledgeBaseFilesByIdQuery: t.Object({ projectId: t.String() }),
  getV1KnowledgeBaseFilesByIdChunksCountParams: t.Object({ id: t.String() }),
  postV1KnowledgeBaseFilesByIdExtractChunksParams: t.Object({ id: t.String() }),
  postV1KnowledgeBaseFilesByIdStoreChunksParams: t.Object({ id: t.String() }),
  postV1KnowledgeBaseFilesByIdStoreChunksBody: t.Object({
    chunks: t.Array(
      t.Object({
        id: t.Optional(t.String()),
        content: t.Optional(t.String()),
        embedding: t.Optional(t.Array(t.Number(), { minItems: 768, maxItems: 768 })),
        chunkIndex: t.Optional(t.Number()),
        metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      }),
    ),
  }),
  getV1KnowledgeBaseFilesByIdChunksParams: t.Object({ id: t.String() }),
  getV1KnowledgeBaseFilesByIdChunksQuery: t.Object({
    embedded: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
  }),
  postV1KnowledgeBaseFilesSearchBody: t.Object({
    knowledgeBaseFileIds: t.Array(t.String()),
    queryEmbedding: t.Array(t.Number(), { minItems: 768, maxItems: 768 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 5 })),
    similarityThreshold: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
  }),
  getV1TemplatesByIdParams: t.Object({ id: t.String() }),
  postV1TemplatesByIdParams: t.Object({ id: t.String() }),
  postV1TemplatesByIdBody: t.Object({
    name: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    description: t.Optional(t.String()),
    tags: t.Optional(
      t.Array(
        t.Object({
          title: t.String(),
          color: t.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
          icon: t.Optional(t.String()),
        }),
      ),
    ),
    blogUrl: t.Optional(t.String()),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    status: t.Optional(t.UnionEnum(['PUBLISHED', 'ARCHIVED'], { default: undefined })),
    categories: t.Optional(t.Array(t.String())),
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
  }),
  deleteV1TemplatesByIdParams: t.Object({ id: t.String() }),
  getV1TemplatesQuery: t.Object({
    type: t.Optional(t.UnionEnum(['OFFICIAL', 'SHARED', 'CUSTOM'], { default: undefined })),
    pieces: t.Optional(t.Array(t.String())),
    tags: t.Optional(t.Array(t.String())),
    search: t.Optional(t.String()),
    category: t.Optional(t.String()),
  }),
  postV1TemplatesBody: t.Object({
    name: t.String(),
    summary: t.String(),
    description: t.String(),
    tags: t.Optional(
      t.Array(
        t.Object({
          title: t.String(),
          color: t.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
          icon: t.Optional(t.String()),
        }),
      ),
    ),
    blogUrl: t.Optional(t.String()),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    author: t.String(),
    categories: t.Array(t.String()),
    type: t.UnionEnum(['OFFICIAL', 'SHARED', 'CUSTOM'], { default: undefined }),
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
  }),
  getV1ProjectsQuery: t.Object({
    externalId: t.Optional(t.String()),
    externalUserId: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    cursor: t.Optional(t.String()),
    displayName: t.Optional(t.String()),
    types: t.Optional(t.Array(t.UnionEnum(['TEAM', 'PERSONAL'], { default: undefined }))),
  }),
  getV1ProjectsResponse200: t.Object(
    {
      data: t.Array(ProjectSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1ProjectsBody: t.Object({
    displayName: t.String({ pattern: '^[^./]+$' }),
    externalId: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    maxConcurrentJobs: t.Optional(t.Union([t.Number(), t.Null()])),
    globalConnectionExternalIds: t.Optional(t.Array(t.String())),
    alertReceiverEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          pattern:
            "^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
        }),
        t.Null(),
      ]),
    ),
  }),
  postV1ProjectsByProjectIdParams: t.Object({ projectId: t.String() }),
  postV1ProjectsByProjectIdBody: t.Object({
    releasesEnabled: t.Optional(t.Boolean()),
    displayName: t.Optional(t.String({ pattern: '^[^./]+$' })),
    externalId: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
    icon: t.Optional(
      t.Object({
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
    ),
    plan: t.Optional(
      t.Object({
        pieces: t.Optional(t.Array(t.String())),
        piecesFilterType: t.Optional(t.UnionEnum(['NONE', 'ALLOWED'], { default: undefined })),
      }),
    ),
    globalConnectionExternalIds: t.Optional(t.Array(t.String())),
    maxConcurrentJobs: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.Null()]),
    ),
  }),
  deleteV1ProjectsByProjectIdParams: t.Object({ projectId: t.String() }),
  getV1ProjectMembersQuery: t.Object({
    projectId: t.String(),
    projectRoleId: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  getV1ProjectMembersResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            userId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            projectId: t.String(),
            projectRoleId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            user: UserSchema,
            projectRole: t.Object(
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
            project: t.Object(
              { id: t.String(), displayName: t.String() },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  deleteV1ProjectMembersByIdParams: t.Object({ id: t.String() }),
  deleteV1ProjectMembersByIdResponse204: t.Not(t.Unknown()),
  postV1PiecesBody: t.Union([
    t.Object(
      {
        packageType: t.Literal('ARCHIVE'),
        scope: t.Literal('PLATFORM'),
        pieceName: t.String({ minLength: 1 }),
        pieceVersion: t.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
        pieceArchive: t.Object({
          filename: t.String(),
          data: t.Unknown(),
          type: t.Literal('file'),
          mimetype: t.Optional(t.String()),
        }),
      },
      { description: 'Private Piece' },
    ),
    t.Object(
      {
        packageType: t.Literal('REGISTRY'),
        scope: t.Literal('PLATFORM'),
        pieceName: t.String({ minLength: 1 }),
        pieceVersion: t.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
      },
      { description: 'NPM Piece' },
    ),
  ]),
  postV1PiecesResponse201: t.Object({}, { additionalProperties: false }),
  postV1GitReposBody: t.Object({
    projectId: t.String({ minLength: 1 }),
    remoteUrl: t.String({ pattern: '^git@[A-Za-z0-9.-]+:[A-Za-z0-9._/-]+(\\.git)?$' }),
    branch: t.String({ pattern: '^(?!-)[A-Za-z0-9._/-]{1,255}$' }),
    branchType: t.UnionEnum(['PRODUCTION', 'DEVELOPMENT'], { default: undefined }),
    sshPrivateKey: t.String({ minLength: 1 }),
    slug: t.String({ pattern: '^(?!\\.{1,2}$)[A-Za-z0-9._-]{1,128}$' }),
  }),
  getV1EventDestinationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  getV1EventDestinationsResponse200: t.Object(
    {
      data: t.Array(
        t.Union([
          t.Object(
            {
              id: t.String(),
              created: t.String(),
              updated: t.String(),
              platformId: t.String(),
              events: t.Array(
                t.UnionEnum(
                  [
                    'flow.created',
                    'flow.deleted',
                    'flow.updated',
                    'flow.published',
                    'flow.activated',
                    'flow.deactivated',
                    'flow.run.resumed',
                    'flow.run.started',
                    'flow.run.finished',
                    'flow.run.retried',
                    'folder.created',
                    'folder.updated',
                    'folder.deleted',
                    'connection.upserted',
                    'connection.deleted',
                    'user.signed.up',
                    'user.signed.in',
                    'user.password.reset',
                    'user.email.verified',
                    'signing.key.created',
                    'project.role.created',
                    'project.role.deleted',
                    'project.role.updated',
                    'project.release.created',
                  ],
                  { default: undefined },
                ),
              ),
              url: t.String({ format: 'uri' }),
              scope: t.Literal('PLATFORM'),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              id: t.String(),
              created: t.String(),
              updated: t.String(),
              platformId: t.String(),
              events: t.Array(
                t.UnionEnum(
                  [
                    'flow.created',
                    'flow.deleted',
                    'flow.updated',
                    'flow.published',
                    'flow.activated',
                    'flow.deactivated',
                    'flow.run.resumed',
                    'flow.run.started',
                    'flow.run.finished',
                    'flow.run.retried',
                    'folder.created',
                    'folder.updated',
                    'folder.deleted',
                    'connection.upserted',
                    'connection.deleted',
                    'user.signed.up',
                    'user.signed.in',
                    'user.password.reset',
                    'user.email.verified',
                    'signing.key.created',
                    'project.role.created',
                    'project.role.deleted',
                    'project.role.updated',
                    'project.release.created',
                  ],
                  { default: undefined },
                ),
              ),
              url: t.String({ format: 'uri' }),
              scope: t.Literal('PROJECT'),
              projectId: t.String(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  getV1ProjectRolesByIdProjectMembersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  }),
  getV1ProjectRolesByIdProjectMembersQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  getV1ProjectRolesByIdProjectMembersResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            id: t.String(),
            created: t.String(),
            updated: t.String(),
            platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            userId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            projectId: t.String(),
            projectRoleId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            user: UserSchema,
            projectRole: t.Object(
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
            project: t.Object(
              { id: t.String(), displayName: t.String() },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1ProjectReleasesBody: t.Union([
    t.Object({
      type: t.Literal('ROLLBACK'),
      name: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      selectedFlowsIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      projectId: t.String(),
      projectReleaseId: t.String(),
    }),
    t.Object({
      type: t.Literal('PROJECT'),
      name: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      selectedFlowsIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      projectId: t.String(),
      targetProjectId: t.String(),
    }),
    t.Object({
      type: t.Literal('GIT'),
      name: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      selectedFlowsIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      projectId: t.String(),
    }),
  ]),
  getV1GlobalConnectionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    scope: t.Optional(t.UnionEnum(['PROJECT', 'PLATFORM'], { default: undefined })),
    pieceName: t.Optional(t.Array(t.String())),
    displayName: t.Optional(t.String()),
    status: t.Optional(
      t.Array(t.UnionEnum(['ACTIVE', 'MISSING', 'ERROR'], { default: undefined })),
    ),
    limit: t.Optional(t.Number()),
  }),
  getV1GlobalConnectionsResponse200: t.Object(
    {
      data: t.Array(AppConnectionSchema),
      next: t.Optional(t.Union([t.String(), t.Null()])),
      previous: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1GlobalConnectionsBody: t.Union([
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('SECRET_TEXT'),
      value: t.Object({ type: t.Literal('SECRET_TEXT'), secret_text: t.String({ minLength: 1 }) }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('OAUTH2'),
      value: t.Object({
        client_id: t.String({ minLength: 1 }),
        code: t.String({ minLength: 1 }),
        code_challenge: t.Optional(t.String()),
        scope: t.String(),
        authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
        client_secret: t.String({ minLength: 1 }),
        grant_type: t.Optional(
          t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
        ),
        props: t.Optional(t.Record(t.String(), t.Unknown())),
        redirect_url: t.String({ minLength: 1 }),
        type: t.Literal('OAUTH2'),
      }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('CLOUD_OAUTH2'),
      value: t.Object({
        client_id: t.String({ minLength: 1 }),
        code: t.String({ minLength: 1 }),
        code_challenge: t.Optional(t.String()),
        scope: t.String(),
        authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
        props: t.Optional(t.Record(t.String(), t.Unknown())),
        type: t.Literal('CLOUD_OAUTH2'),
      }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('PLATFORM_OAUTH2'),
      value: t.Object({
        client_id: t.String({ minLength: 1 }),
        code: t.String({ minLength: 1 }),
        code_challenge: t.Optional(t.String()),
        scope: t.String(),
        authorization_method: t.Optional(t.UnionEnum(['HEADER', 'BODY'], { default: undefined })),
        props: t.Optional(t.Record(t.String(), t.Unknown())),
        type: t.Literal('PLATFORM_OAUTH2'),
        redirect_url: t.String({ minLength: 1 }),
      }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('BASIC_AUTH'),
      value: t.Object({
        username: t.String({ minLength: 1 }),
        password: t.String({ minLength: 1 }),
        type: t.Literal('BASIC_AUTH'),
      }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('CUSTOM_AUTH'),
      value: t.Object({ type: t.Literal('CUSTOM_AUTH'), props: t.Record(t.String(), t.Unknown()) }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
    t.Object({
      displayName: t.String(),
      pieceName: t.String(),
      metadata: t.Optional(t.Record(t.String(), t.Unknown())),
      pieceVersion: t.Optional(t.String()),
      type: t.Literal('NO_AUTH'),
      value: t.Object({ type: t.Literal('NO_AUTH') }),
      scope: t.Literal('PLATFORM'),
      projectIds: t.Array(t.String()),
      externalId: t.Optional(t.String()),
      preSelectForNewProjects: t.Optional(t.Boolean()),
    }),
  ]),
  postV1GlobalConnectionsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1GlobalConnectionsByIdBody: t.Object({
    displayName: t.String({ minLength: 1 }),
    projectIds: t.Optional(t.Array(t.String())),
    metadata: t.Optional(t.Record(t.String(), t.Unknown())),
    preSelectForNewProjects: t.Optional(t.Boolean()),
  }),
  deleteV1GlobalConnectionsByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  deleteV1GlobalConnectionsByIdResponse204: t.Not(t.Unknown()),
  postV1EmbedSubdomainAllowedEmbedOriginsResponse200: t.Object(
    { allowedEmbedOrigins: t.Array(t.String()) },
    { additionalProperties: false },
  ),
  getV1AgentsConversationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  postV1AgentsConversationsBody: t.Object({
    title: t.Optional(t.Union([t.String(), t.Null()])),
    modelName: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getV1AgentsConversationsByIdParams: t.Object({ id: t.String() }),
  postV1AgentsConversationsByIdParams: t.Object({ id: t.String() }),
  postV1AgentsConversationsByIdBody: t.Object({
    title: t.Optional(t.Union([t.String(), t.Null()])),
    modelName: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  deleteV1AgentsConversationsByIdParams: t.Object({ id: t.String() }),
  getV1AgentsConversationsByIdMessagesParams: t.Object({ id: t.String() }),
  postV1AgentsConversationsByIdMessagesParams: t.Object({ id: t.String() }),
  postV1AgentsConversationsByIdMessagesBody: t.Object({
    content: t.String({ maxLength: 51200 }),
    files: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ minLength: 1, maxLength: 255 }),
          mimeType: t.UnionEnum(
            [
              'image/png',
              'image/jpeg',
              'image/gif',
              'image/webp',
              'text/plain',
              'text/csv',
              'text/markdown',
              'application/json',
              'application/pdf',
            ],
            { default: undefined },
          ),
          data: t.String({ maxLength: 13981014 }),
        }),
        { maxItems: 10 },
      ),
    ),
  }),
  postV1AgentsToolApprovalsByGateIdParams: t.Object({ gateId: t.String() }),
  postV1AgentsToolApprovalsByGateIdBody: t.Object({ approved: t.Boolean() }),
  postV1PlatformConfigurationsBody: t.Object({
    isProductTelemetryEnabled: t.Optional(t.Boolean()),
    isInfraSetupTelemetryEnabled: t.Optional(t.Boolean()),
    maxBarrierSignals: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
    aiSpecificModelsVisible: t.Optional(t.Boolean()),
    defaultChatModel: t.Optional(
      t.Union([
        t.Union([
          t.Object({ type: t.Literal('tier'), tierId: t.String() }),
          t.Object({
            type: t.Literal('model'),
            provider: t.UnionEnum(
              [
                'openai',
                'openrouter',
                'anthropic',
                'azure',
                'google',
                'activepieces',
                'cloudflare-gateway',
                'custom',
                'bedrock',
                'vertex',
                'mistral',
                'xai',
                'deepseek',
                'zai',
                'qwen',
                'minimax',
                'moonshot',
                'meta',
                'nvidia',
              ],
              { default: undefined },
            ),
            providerConfigId: t.String(),
            modelId: t.String(),
          }),
        ]),
        t.Null(),
      ]),
    ),
  }),
  postV1PlatformConfigurationsResponse200: t.Object(
    {
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      platformId: t.String(),
      isProductTelemetryEnabled: t.Boolean(),
      isInfraSetupTelemetryEnabled: t.Boolean(),
      maxBarrierSignals: t.Integer({ minimum: 1, maximum: 10000 }),
      aiSpecificModelsVisible: t.Boolean(),
      defaultChatModel: t.Optional(
        t.Union([
          t.Union([
            t.Object(
              { type: t.Literal('tier'), tierId: t.String() },
              { additionalProperties: false },
            ),
            t.Object(
              {
                type: t.Literal('model'),
                provider: t.UnionEnum(
                  [
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ],
                  { default: undefined },
                ),
                providerConfigId: t.String(),
                modelId: t.String(),
              },
              { additionalProperties: false },
            ),
          ]),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  getV1AiProvidersConfigsResponse200: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      provider: t.UnionEnum(
        [
          'openai',
          'openrouter',
          'anthropic',
          'azure',
          'google',
          'activepieces',
          'cloudflare-gateway',
          'custom',
          'bedrock',
          'vertex',
          'mistral',
          'xai',
          'deepseek',
          'zai',
          'qwen',
          'minimax',
          'moonshot',
          'meta',
          'nvidia',
        ],
        { default: undefined },
      ),
      config: t.Union([
        t.Object({
          apiKeyHeader: t.String(),
          baseUrl: t.String(),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
          defaultHeaders: t.Optional(t.Record(t.String(), t.String())),
          apiStyle: t.Optional(t.UnionEnum(['chat', 'responses'], { default: undefined })),
        }),
        t.Object({
          accountId: t.String(),
          gatewayId: t.String(),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
          vertexProject: t.Optional(t.String()),
          vertexRegion: t.Optional(t.String()),
        }),
        t.Object({ resourceName: t.String(), apiVersion: t.Optional(t.String()) }),
        t.Object({
          project: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
          region: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
        }),
        t.Object({ region: t.String({ minLength: 1 }) }),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
      ]),
      enabledForChat: t.Boolean(),
      modelScope: t.UnionEnum(['all', 'selected'], { default: undefined }),
      modelIds: t.Array(t.String()),
      projectScope: t.UnionEnum(['all', 'selected', 'except'], { default: undefined }),
      projectIds: t.Array(t.String()),
      status: t.UnionEnum(['active', 'out_of_credits', 'rejected', 'unreachable'], {
        default: undefined,
      }),
      statusReason: t.Union([t.String(), t.Null()]),
      statusUpdated: t.Union([t.String(), t.Null()]),
    }),
  ),
  getV1AiProvidersConfigsByIdModelsParams: t.Object({ id: t.String() }),
  getV1AiProvidersConfigsByIdModelsResponse200: t.Array(
    t.Object(
      {
        id: t.String(),
        name: t.String(),
        type: t.UnionEnum(['image', 'text'], { default: undefined }),
        metadata: t.Optional(
          t.Object(
            {
              contextTokens: t.Optional(t.Number()),
              maxOutputTokens: t.Optional(t.Number()),
              releaseDate: t.Optional(t.String()),
              inputCostPerMillionTokens: t.Optional(t.Number()),
              outputCostPerMillionTokens: t.Optional(t.Number()),
              cacheReadCostPerMillionTokens: t.Optional(t.Number()),
              cacheWriteCostPerMillionTokens: t.Optional(t.Number()),
              supportsToolCalling: t.Optional(t.Boolean()),
              supportsReasoning: t.Optional(t.Boolean()),
              supportsVision: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  getV1AiProvidersConfigsByIdSuggestedModelsParams: t.Object({ id: t.String() }),
  getV1AiProvidersConfigsByIdSuggestedModelsResponse200: t.Array(t.String()),
  getV1AiProvidersModelOptionsPlatformQuery: t.Object({
    surface: t.UnionEnum(['flow', 'agent', 'chat'], { default: undefined }),
  }),
  getV1AiProvidersModelOptionsPlatformResponse200: t.Object(
    {
      tiers: t.Array(
        t.Object(
          {
            id: t.String(),
            name: t.String(),
            emoji: t.String(),
            description: t.Optional(t.Union([t.String(), t.Null()])),
            isDefault: t.Boolean(),
            isFast: t.Boolean(),
            main: t.Object(
              {
                provider: t.UnionEnum(
                  [
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ],
                  { default: undefined },
                ),
                modelId: t.String(),
                name: t.String(),
                keyName: t.String(),
                metadata: t.Optional(
                  t.Object(
                    {
                      contextTokens: t.Optional(t.Number()),
                      maxOutputTokens: t.Optional(t.Number()),
                      releaseDate: t.Optional(t.String()),
                      inputCostPerMillionTokens: t.Optional(t.Number()),
                      outputCostPerMillionTokens: t.Optional(t.Number()),
                      cacheReadCostPerMillionTokens: t.Optional(t.Number()),
                      cacheWriteCostPerMillionTokens: t.Optional(t.Number()),
                      supportsToolCalling: t.Optional(t.Boolean()),
                      supportsReasoning: t.Optional(t.Boolean()),
                      supportsVision: t.Optional(t.Boolean()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            fallbacks: t.Array(
              t.Object(
                {
                  provider: t.UnionEnum(
                    [
                      'openai',
                      'openrouter',
                      'anthropic',
                      'azure',
                      'google',
                      'activepieces',
                      'cloudflare-gateway',
                      'custom',
                      'bedrock',
                      'vertex',
                      'mistral',
                      'xai',
                      'deepseek',
                      'zai',
                      'qwen',
                      'minimax',
                      'moonshot',
                      'meta',
                      'nvidia',
                    ],
                    { default: undefined },
                  ),
                  modelId: t.String(),
                  name: t.String(),
                  keyName: t.String(),
                  metadata: t.Optional(
                    t.Object(
                      {
                        contextTokens: t.Optional(t.Number()),
                        maxOutputTokens: t.Optional(t.Number()),
                        releaseDate: t.Optional(t.String()),
                        inputCostPerMillionTokens: t.Optional(t.Number()),
                        outputCostPerMillionTokens: t.Optional(t.Number()),
                        cacheReadCostPerMillionTokens: t.Optional(t.Number()),
                        cacheWriteCostPerMillionTokens: t.Optional(t.Number()),
                        supportsToolCalling: t.Optional(t.Boolean()),
                        supportsReasoning: t.Optional(t.Boolean()),
                        supportsVision: t.Optional(t.Boolean()),
                      },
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
      ),
      credits: t.Optional(
        t.Union([
          t.Object(
            {
              providerConfigId: t.String(),
              defaultTierId: t.String(),
              tiers: t.Array(
                t.Object(
                  {
                    id: t.String(),
                    label: t.String(),
                    model: t.Object(
                      {
                        provider: t.UnionEnum(
                          [
                            'openai',
                            'openrouter',
                            'anthropic',
                            'azure',
                            'google',
                            'activepieces',
                            'cloudflare-gateway',
                            'custom',
                            'bedrock',
                            'vertex',
                            'mistral',
                            'xai',
                            'deepseek',
                            'zai',
                            'qwen',
                            'minimax',
                            'moonshot',
                            'meta',
                            'nvidia',
                          ],
                          { default: undefined },
                        ),
                        modelId: t.String(),
                        name: t.String(),
                        keyName: t.String(),
                        metadata: t.Optional(
                          t.Object(
                            {
                              contextTokens: t.Optional(t.Number()),
                              maxOutputTokens: t.Optional(t.Number()),
                              releaseDate: t.Optional(t.String()),
                              inputCostPerMillionTokens: t.Optional(t.Number()),
                              outputCostPerMillionTokens: t.Optional(t.Number()),
                              cacheReadCostPerMillionTokens: t.Optional(t.Number()),
                              cacheWriteCostPerMillionTokens: t.Optional(t.Number()),
                              supportsToolCalling: t.Optional(t.Boolean()),
                              supportsReasoning: t.Optional(t.Boolean()),
                              supportsVision: t.Optional(t.Boolean()),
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
              ),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
      keys: t.Array(
        t.Object(
          {
            providerConfigId: t.String(),
            provider: t.UnionEnum(
              [
                'openai',
                'openrouter',
                'anthropic',
                'azure',
                'google',
                'activepieces',
                'cloudflare-gateway',
                'custom',
                'bedrock',
                'vertex',
                'mistral',
                'xai',
                'deepseek',
                'zai',
                'qwen',
                'minimax',
                'moonshot',
                'meta',
                'nvidia',
              ],
              { default: undefined },
            ),
            name: t.String(),
            models: t.Array(
              t.Object(
                {
                  id: t.String(),
                  name: t.String(),
                  type: t.UnionEnum(['image', 'text'], { default: undefined }),
                  metadata: t.Optional(
                    t.Object(
                      {
                        contextTokens: t.Optional(t.Number()),
                        maxOutputTokens: t.Optional(t.Number()),
                        releaseDate: t.Optional(t.String()),
                        inputCostPerMillionTokens: t.Optional(t.Number()),
                        outputCostPerMillionTokens: t.Optional(t.Number()),
                        cacheReadCostPerMillionTokens: t.Optional(t.Number()),
                        cacheWriteCostPerMillionTokens: t.Optional(t.Number()),
                        supportsToolCalling: t.Optional(t.Boolean()),
                        supportsReasoning: t.Optional(t.Boolean()),
                        supportsVision: t.Optional(t.Boolean()),
                      },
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
      ),
      defaultChoice: t.Optional(
        t.Union([
          t.Union([
            t.Object(
              { type: t.Literal('tier'), tierId: t.String() },
              { additionalProperties: false },
            ),
            t.Object(
              {
                type: t.Literal('model'),
                provider: t.UnionEnum(
                  [
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ],
                  { default: undefined },
                ),
                providerConfigId: t.String(),
                modelId: t.String(),
              },
              { additionalProperties: false },
            ),
          ]),
          t.Null(),
        ]),
      ),
      movedTiers: t.Record(t.String(), t.String()),
      specificModelsHidden: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  postV1AiProvidersBody: t.Union([
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('openai'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('openrouter'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('anthropic'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('azure'),
      config: t.Object({ resourceName: t.String(), apiVersion: t.Optional(t.String()) }),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('google'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('cloudflare-gateway'),
      config: t.Object({
        accountId: t.String(),
        gatewayId: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        vertexProject: t.Optional(t.String()),
        vertexRegion: t.Optional(t.String()),
      }),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('custom'),
      config: t.Object({
        apiKeyHeader: t.String(),
        baseUrl: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        defaultHeaders: t.Optional(t.Record(t.String(), t.String())),
        apiStyle: t.Optional(t.UnionEnum(['chat', 'responses'], { default: undefined })),
      }),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('activepieces'),
      config: t.Object({}),
      auth: t.Object(
        { apiKey: t.String(), apiKeyHash: t.String() },
        { additionalProperties: false },
      ),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('bedrock'),
      config: t.Object({ region: t.String({ minLength: 1 }) }),
      auth: t.Object(
        {
          accessKeyId: t.String({ minLength: 1 }),
          secretAccessKey: t.String({ minLength: 1 }),
          sessionToken: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('vertex'),
      config: t.Object({
        project: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        region: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
      }),
      auth: t.Object(
        { serviceAccountJson: t.String({ minLength: 1 }) },
        { additionalProperties: false },
      ),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('mistral'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('xai'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('deepseek'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('zai'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('qwen'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('minimax'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('moonshot'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('meta'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
    t.Object({
      displayName: t.String({ minLength: 1 }),
      provider: t.Literal('nvidia'),
      config: t.Object({}),
      auth: t.Object({ apiKey: t.String() }, { additionalProperties: false }),
    }),
  ]),
  postV1AiProvidersResponse200: t.Object({
    id: t.String(),
    name: t.String(),
    provider: t.UnionEnum(
      [
        'openai',
        'openrouter',
        'anthropic',
        'azure',
        'google',
        'activepieces',
        'cloudflare-gateway',
        'custom',
        'bedrock',
        'vertex',
        'mistral',
        'xai',
        'deepseek',
        'zai',
        'qwen',
        'minimax',
        'moonshot',
        'meta',
        'nvidia',
      ],
      { default: undefined },
    ),
    config: t.Union([
      t.Object({
        apiKeyHeader: t.String(),
        baseUrl: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        defaultHeaders: t.Optional(t.Record(t.String(), t.String())),
        apiStyle: t.Optional(t.UnionEnum(['chat', 'responses'], { default: undefined })),
      }),
      t.Object({
        accountId: t.String(),
        gatewayId: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        vertexProject: t.Optional(t.String()),
        vertexRegion: t.Optional(t.String()),
      }),
      t.Object({ resourceName: t.String(), apiVersion: t.Optional(t.String()) }),
      t.Object({
        project: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        region: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
      }),
      t.Object({ region: t.String({ minLength: 1 }) }),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
    ]),
    enabledForChat: t.Boolean(),
    modelScope: t.UnionEnum(['all', 'selected'], { default: undefined }),
    modelIds: t.Array(t.String()),
    projectScope: t.UnionEnum(['all', 'selected', 'except'], { default: undefined }),
    projectIds: t.Array(t.String()),
    status: t.UnionEnum(['active', 'out_of_credits', 'rejected', 'unreachable'], {
      default: undefined,
    }),
    statusReason: t.Union([t.String(), t.Null()]),
    statusUpdated: t.Union([t.String(), t.Null()]),
  }),
  postV1AiProvidersByIdRecheckParams: t.Object({ id: t.String() }),
  postV1AiProvidersByIdRecheckResponse200: t.Object(
    {
      status: t.UnionEnum(['active', 'out_of_credits', 'rejected', 'unreachable'], {
        default: undefined,
      }),
    },
    { additionalProperties: false },
  ),
  postV1AiProvidersByIdParams: t.Object({ id: t.String() }),
  postV1AiProvidersByIdBody: t.Object({
    displayName: t.String({ minLength: 1 }),
    config: t.Optional(
      t.Union([
        t.Object({
          apiKeyHeader: t.String(),
          baseUrl: t.String(),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
          defaultHeaders: t.Optional(t.Record(t.String(), t.String())),
          apiStyle: t.Optional(t.UnionEnum(['chat', 'responses'], { default: undefined })),
        }),
        t.Object({
          accountId: t.String(),
          gatewayId: t.String(),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
          vertexProject: t.Optional(t.String()),
          vertexRegion: t.Optional(t.String()),
        }),
        t.Object({ resourceName: t.String(), apiVersion: t.Optional(t.String()) }),
        t.Object({
          project: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
          region: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
          models: t.Array(
            t.Object({
              modelId: t.String(),
              modelName: t.String(),
              modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
            }),
          ),
        }),
        t.Object({ region: t.String({ minLength: 1 }) }),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
        t.Object({}),
      ]),
    ),
    auth: t.Optional(
      t.Union([
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
        t.Object({ apiKey: t.String(), apiKeyHash: t.String() }, { additionalProperties: false }),
        t.Object(
          {
            accessKeyId: t.String({ minLength: 1 }),
            secretAccessKey: t.String({ minLength: 1 }),
            sessionToken: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        t.Object(
          { serviceAccountJson: t.String({ minLength: 1 }) },
          { additionalProperties: false },
        ),
        t.Object({ apiKey: t.String() }, { additionalProperties: false }),
      ]),
    ),
    enabledForChat: t.Optional(t.Boolean()),
    modelScope: t.Optional(t.UnionEnum(['all', 'selected'], { default: undefined })),
    modelIds: t.Optional(t.Array(t.String())),
    projectScope: t.Optional(t.UnionEnum(['all', 'selected', 'except'], { default: undefined })),
    projectIds: t.Optional(t.Array(t.String())),
  }),
  postV1AiProvidersByIdResponse200: t.Object({
    id: t.String(),
    name: t.String(),
    provider: t.UnionEnum(
      [
        'openai',
        'openrouter',
        'anthropic',
        'azure',
        'google',
        'activepieces',
        'cloudflare-gateway',
        'custom',
        'bedrock',
        'vertex',
        'mistral',
        'xai',
        'deepseek',
        'zai',
        'qwen',
        'minimax',
        'moonshot',
        'meta',
        'nvidia',
      ],
      { default: undefined },
    ),
    config: t.Union([
      t.Object({
        apiKeyHeader: t.String(),
        baseUrl: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        defaultHeaders: t.Optional(t.Record(t.String(), t.String())),
        apiStyle: t.Optional(t.UnionEnum(['chat', 'responses'], { default: undefined })),
      }),
      t.Object({
        accountId: t.String(),
        gatewayId: t.String(),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
        vertexProject: t.Optional(t.String()),
        vertexRegion: t.Optional(t.String()),
      }),
      t.Object({ resourceName: t.String(), apiVersion: t.Optional(t.String()) }),
      t.Object({
        project: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        region: t.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
        models: t.Array(
          t.Object({
            modelId: t.String(),
            modelName: t.String(),
            modelType: t.UnionEnum(['image', 'text'], { default: undefined }),
          }),
        ),
      }),
      t.Object({ region: t.String({ minLength: 1 }) }),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
      t.Object({}),
    ]),
    enabledForChat: t.Boolean(),
    modelScope: t.UnionEnum(['all', 'selected'], { default: undefined }),
    modelIds: t.Array(t.String()),
    projectScope: t.UnionEnum(['all', 'selected', 'except'], { default: undefined }),
    projectIds: t.Array(t.String()),
    status: t.UnionEnum(['active', 'out_of_credits', 'rejected', 'unreachable'], {
      default: undefined,
    }),
    statusReason: t.Union([t.String(), t.Null()]),
    statusUpdated: t.Union([t.String(), t.Null()]),
  }),
  deleteV1AiProvidersByIdParams: t.Object({ id: t.String() }),
  getV1PlatformModelTiersAdminResponse200: t.Array(
    t.Object(
      {
        id: t.String(),
        created: t.String(),
        updated: t.String(),
        platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        name: t.String(),
        emoji: t.String(),
        description: t.Optional(t.Union([t.String(), t.Null()])),
        position: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        entries: t.Array(
          t.Object(
            {
              configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
              modelId: t.String({ minLength: 1, maxLength: 256 }),
            },
            { additionalProperties: false },
          ),
        ),
        isDefault: t.Boolean(),
        isFast: t.Boolean(),
        thinkingBudget: t.Optional(
          t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
        ),
        deleted: t.Optional(t.Union([t.String(), t.Null()])),
        replacedBy: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
      },
      { additionalProperties: false },
    ),
  ),
  postV1PlatformModelTiersBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 40 }),
    emoji: t.String({
      pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
      minLength: 1,
      maxLength: 16,
    }),
    description: t.Optional(t.Union([t.String({ maxLength: 120 }), t.Null()])),
    entries: t.Array(
      t.Object({
        configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        modelId: t.String({ minLength: 1, maxLength: 256 }),
      }),
      { minItems: 1, maxItems: 5 },
    ),
    thinkingBudget: t.Optional(
      t.Union([t.Integer({ minimum: -9007199254740991, maximum: 64000 }), t.Null()]),
    ),
  }),
  postV1PlatformModelTiersResponse200: t.Object(
    {
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
      name: t.String(),
      emoji: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      position: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      entries: t.Array(
        t.Object(
          {
            configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            modelId: t.String({ minLength: 1, maxLength: 256 }),
          },
          { additionalProperties: false },
        ),
      ),
      isDefault: t.Boolean(),
      isFast: t.Boolean(),
      thinkingBudget: t.Optional(
        t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
      ),
      deleted: t.Optional(t.Union([t.String(), t.Null()])),
      replacedBy: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
    },
    { additionalProperties: false },
  ),
  postV1PlatformModelTiersReorderBody: t.Object({
    tierIds: t.Array(t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), { minItems: 1 }),
  }),
  postV1PlatformModelTiersReorderResponse200: t.Array(
    t.Object(
      {
        id: t.String(),
        created: t.String(),
        updated: t.String(),
        platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
        name: t.String(),
        emoji: t.String(),
        description: t.Optional(t.Union([t.String(), t.Null()])),
        position: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        entries: t.Array(
          t.Object(
            {
              configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
              modelId: t.String({ minLength: 1, maxLength: 256 }),
            },
            { additionalProperties: false },
          ),
        ),
        isDefault: t.Boolean(),
        isFast: t.Boolean(),
        thinkingBudget: t.Optional(
          t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
        ),
        deleted: t.Optional(t.Union([t.String(), t.Null()])),
        replacedBy: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
      },
      { additionalProperties: false },
    ),
  ),
  postV1PlatformModelTiersByIdParams: t.Object({ id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }) }),
  postV1PlatformModelTiersByIdBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 40 })),
    emoji: t.Optional(
      t.String({
        pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
        minLength: 1,
        maxLength: 16,
      }),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 120 }), t.Null()])),
    entries: t.Optional(
      t.Array(
        t.Object({
          configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
          modelId: t.String({ minLength: 1, maxLength: 256 }),
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
    thinkingBudget: t.Optional(
      t.Union([t.Integer({ minimum: -9007199254740991, maximum: 64000 }), t.Null()]),
    ),
    isDefault: t.Optional(t.Literal(true)),
    isFast: t.Optional(t.Literal(true)),
  }),
  postV1PlatformModelTiersByIdResponse200: t.Object(
    {
      id: t.String(),
      created: t.String(),
      updated: t.String(),
      platformId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
      name: t.String(),
      emoji: t.String(),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      position: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      entries: t.Array(
        t.Object(
          {
            configId: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
            modelId: t.String({ minLength: 1, maxLength: 256 }),
          },
          { additionalProperties: false },
        ),
      ),
      isDefault: t.Boolean(),
      isFast: t.Boolean(),
      thinkingBudget: t.Optional(
        t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
      ),
      deleted: t.Optional(t.Union([t.String(), t.Null()])),
      replacedBy: t.Optional(t.Union([t.String({ pattern: '^[0-9a-zA-Z]{21}$' }), t.Null()])),
    },
    { additionalProperties: false },
  ),
  deleteV1PlatformModelTiersByIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
  }),
  deleteV1PlatformModelTiersByIdQuery: t.Object({
    replacedBy: t.Optional(t.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
  }),
  getV1AiToolsResponse200: t.Array(
    t.Object(
      {
        id: t.String(),
        capability: t.UnionEnum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS'], {
          default: undefined,
        }),
        provider: t.UnionEnum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider'], {
          default: undefined,
        }),
        config: t.Union([t.Record(t.String(), t.Unknown()), t.Null()]),
        enabled: t.Boolean(),
        hasApiKey: t.Boolean(),
      },
      { additionalProperties: false },
    ),
  ),
  postV1AiToolsBody: t.Object({
    capability: t.UnionEnum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS'], {
      default: undefined,
    }),
    provider: t.UnionEnum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider'], {
      default: undefined,
    }),
    auth: t.Optional(t.Object({ apiKey: t.String({ minLength: 1 }) })),
    config: t.Optional(t.Record(t.String(), t.Unknown())),
    enabled: t.Optional(t.Boolean()),
  }),
  postV1AiToolsByIdParams: t.Object({ id: t.String() }),
  postV1AiToolsByIdBody: t.Object({
    provider: t.Optional(
      t.UnionEnum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider'], { default: undefined }),
    ),
    auth: t.Optional(t.Object({ apiKey: t.String({ minLength: 1 }) })),
    config: t.Optional(t.Record(t.String(), t.Unknown())),
    enabled: t.Optional(t.Boolean()),
  }),
  deleteV1AiToolsByIdParams: t.Object({ id: t.String() }),
  getV1AiUsageOverviewQuery: t.Object({
    period: t.UnionEnum(
      ['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month'],
      { default: undefined },
    ),
    scope: t.UnionEnum(['all', 'production', 'testing'], { default: undefined }),
  }),
  getV1AiUsageOverviewResponse200: t.Object(
    {
      history: t.Object(
        {
          trackingSince: t.Union([t.String(), t.Null()]),
          hasAnyUsage: t.Boolean(),
          coveredDays: t.Number(),
          periodDays: t.Number(),
          currentCoverage: t.Number(),
          comparable: t.Boolean(),
        },
        { additionalProperties: false },
      ),
      ranges: t.Object(
        {
          current: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
          previous: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      totals: t.Object(
        {
          spendUsd: t.Number(),
          previousSpendUsd: t.Number(),
          calls: t.Number(),
          previousCalls: t.Number(),
          tokens: t.Number(),
          previousTokens: t.Number(),
          cacheShare: t.Number(),
          managedCredits: t.Number(),
        },
        { additionalProperties: false },
      ),
      series: t.Array(
        t.Object(
          {
            label: t.String(),
            spendUsd: t.Union([t.Number(), t.Null()]),
            calls: t.Union([t.Number(), t.Null()]),
            tokens: t.Union([t.Number(), t.Null()]),
            previousSpendUsd: t.Union([t.Number(), t.Null()]),
            previousCalls: t.Union([t.Number(), t.Null()]),
            previousTokens: t.Union([t.Number(), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
      bySource: t.Array(
        t.Object(
          {
            source: t.UnionEnum(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base'], {
              default: undefined,
            }),
            spendUsd: t.Number(),
          },
          { additionalProperties: false },
        ),
      ),
      top: t.Record(
        t.String(),
        t.Array(
          t.Object(
            {
              dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
                default: undefined,
              }),
              id: t.String(),
              name: t.Union([t.String(), t.Null()]),
              parent: t.Optional(t.String()),
              provider: t.Optional(
                t.UnionEnum(
                  [
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ],
                  { default: undefined },
                ),
              ),
              flowCount: t.Optional(t.Number()),
              agentCount: t.Optional(t.Number()),
              spendUsd: t.Number(),
              previousSpendUsd: t.Number(),
              calls: t.Number(),
              tokens: t.Number(),
              comparable: t.Boolean(),
              sharedUsd: t.Optional(t.Number()),
              inputPrice: t.Optional(t.Number()),
              outputPrice: t.Optional(t.Number()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getV1AiUsageItemsQuery: t.Object({
    period: t.UnionEnum(
      ['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month'],
      { default: undefined },
    ),
    scope: t.UnionEnum(['all', 'production', 'testing'], { default: undefined }),
    dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
      default: undefined,
    }),
  }),
  getV1AiUsageItemsResponse200: t.Object(
    {
      history: t.Object(
        {
          trackingSince: t.Union([t.String(), t.Null()]),
          hasAnyUsage: t.Boolean(),
          coveredDays: t.Number(),
          periodDays: t.Number(),
          currentCoverage: t.Number(),
          comparable: t.Boolean(),
        },
        { additionalProperties: false },
      ),
      ranges: t.Object(
        {
          current: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
          previous: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      items: t.Array(
        t.Object(
          {
            dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
              default: undefined,
            }),
            id: t.String(),
            name: t.Union([t.String(), t.Null()]),
            parent: t.Optional(t.String()),
            provider: t.Optional(
              t.UnionEnum(
                [
                  'openai',
                  'openrouter',
                  'anthropic',
                  'azure',
                  'google',
                  'activepieces',
                  'cloudflare-gateway',
                  'custom',
                  'bedrock',
                  'vertex',
                  'mistral',
                  'xai',
                  'deepseek',
                  'zai',
                  'qwen',
                  'minimax',
                  'moonshot',
                  'meta',
                  'nvidia',
                ],
                { default: undefined },
              ),
            ),
            flowCount: t.Optional(t.Number()),
            agentCount: t.Optional(t.Number()),
            spendUsd: t.Number(),
            previousSpendUsd: t.Number(),
            calls: t.Number(),
            tokens: t.Number(),
            comparable: t.Boolean(),
            sharedUsd: t.Optional(t.Number()),
            inputPrice: t.Optional(t.Number()),
            outputPrice: t.Optional(t.Number()),
          },
          { additionalProperties: false },
        ),
      ),
      count: t.Number(),
      itemsSpendUsd: t.Number(),
      totalSpendUsd: t.Number(),
      truncated: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  getV1AiUsageItemsByDimensionByIdParams: t.Object({
    dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
      default: undefined,
    }),
    id: t.String({ minLength: 1, maxLength: 512 }),
  }),
  getV1AiUsageItemsByDimensionByIdQuery: t.Object({
    period: t.UnionEnum(
      ['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month'],
      { default: undefined },
    ),
    scope: t.UnionEnum(['all', 'production', 'testing'], { default: undefined }),
  }),
  getV1AiUsageItemsByDimensionByIdResponse200: t.Object(
    {
      history: t.Object(
        {
          trackingSince: t.Union([t.String(), t.Null()]),
          hasAnyUsage: t.Boolean(),
          coveredDays: t.Number(),
          periodDays: t.Number(),
          currentCoverage: t.Number(),
          comparable: t.Boolean(),
        },
        { additionalProperties: false },
      ),
      ranges: t.Object(
        {
          current: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
          previous: t.Object(
            { start: t.String(), end: t.String() },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      item: t.Object(
        {
          dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
            default: undefined,
          }),
          id: t.String(),
          name: t.Union([t.String(), t.Null()]),
          parent: t.Optional(t.String()),
          provider: t.Optional(
            t.UnionEnum(
              [
                'openai',
                'openrouter',
                'anthropic',
                'azure',
                'google',
                'activepieces',
                'cloudflare-gateway',
                'custom',
                'bedrock',
                'vertex',
                'mistral',
                'xai',
                'deepseek',
                'zai',
                'qwen',
                'minimax',
                'moonshot',
                'meta',
                'nvidia',
              ],
              { default: undefined },
            ),
          ),
          flowCount: t.Optional(t.Number()),
          agentCount: t.Optional(t.Number()),
          spendUsd: t.Number(),
          previousSpendUsd: t.Number(),
          calls: t.Number(),
          tokens: t.Number(),
          comparable: t.Boolean(),
          sharedUsd: t.Optional(t.Number()),
          inputPrice: t.Optional(t.Number()),
          outputPrice: t.Optional(t.Number()),
        },
        { additionalProperties: false },
      ),
      series: t.Array(
        t.Object(
          {
            label: t.String(),
            spendUsd: t.Union([t.Number(), t.Null()]),
            calls: t.Union([t.Number(), t.Null()]),
            tokens: t.Union([t.Number(), t.Null()]),
            previousSpendUsd: t.Union([t.Number(), t.Null()]),
            previousCalls: t.Union([t.Number(), t.Null()]),
            previousTokens: t.Union([t.Number(), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
      related: t.Record(
        t.String(),
        t.Array(
          t.Object(
            {
              dimension: t.UnionEnum(['project', 'flow', 'agent', 'user', 'key', 'model'], {
                default: undefined,
              }),
              id: t.String(),
              name: t.Union([t.String(), t.Null()]),
              parent: t.Optional(t.String()),
              provider: t.Optional(
                t.UnionEnum(
                  [
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ],
                  { default: undefined },
                ),
              ),
              flowCount: t.Optional(t.Number()),
              agentCount: t.Optional(t.Number()),
              spendUsd: t.Number(),
              previousSpendUsd: t.Number(),
              calls: t.Number(),
              tokens: t.Number(),
              comparable: t.Boolean(),
              sharedUsd: t.Optional(t.Number()),
              inputPrice: t.Optional(t.Number()),
              outputPrice: t.Optional(t.Number()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      bySource: t.Optional(
        t.Array(
          t.Object(
            {
              source: t.UnionEnum(
                ['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base'],
                { default: undefined },
              ),
              spendUsd: t.Number(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      runs: t.Optional(t.Number()),
      reportedUsd: t.Optional(t.Number()),
      estimatedUsd: t.Optional(t.Number()),
    },
    { additionalProperties: false },
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
