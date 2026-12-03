import { t, type UnwrapSchema } from 'elysia'

export const AutomationModel = {
  getAutomationActions202609AppIdGetPageParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getAutomationActions202609AppIdGetPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postAutomationActions202609AppIdCreateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
  }),
  getAutomationActions202609AppIdDefinitionIdGetByIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
  }),
  getAutomationActions202609AppIdDefinitionIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  deleteAutomationActions202609AppIdDefinitionIdArchiveParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
  }),
  patchAutomationActions202609AppIdDefinitionIdUpdateParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
  }),
  getAutomationActions202609AppIdDefinitionIdFunctionsGetPageParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
  }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeGetByFunctionTypeParams: t.Object(
    {
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    },
  ),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeCreateOrReplaceByFunctionTypeParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeArchiveByFunctionTypeParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdGetByIdParams: t.Object(
    {
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    },
  ),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdCreateOrReplaceParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdArchiveParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
      functionId: t.String({ example: null }),
      functionType: t.UnionEnum(
        [
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ],
        { example: null, default: undefined },
      ),
    }),
  getAutomationActions202609AppIdDefinitionIdRequiresObjectAutomationV4ActionsAppIdDefinitionIdRequiresObjectParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
    }),
  postAutomationActions202609AppIdDefinitionIdRequiresObjectAutomationV4ActionsAppIdDefinitionIdRequiresObjectParams:
    t.Object({
      appId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      definitionId: t.String({ example: null }),
    }),
  getAutomationActions202609AppIdDefinitionIdRevisionsGetPageParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
  }),
  getAutomationActions202609AppIdDefinitionIdRevisionsGetPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdGetByIdParams: t.Object({
    appId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    definitionId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postAutomationActionsCallbacks202609CallbackIdCompleteCompleteParams: t.Object({
    callbackId: t.String({ example: null }),
  }),
} as const

export type AutomationModel = {
  [k in keyof typeof AutomationModel]: UnwrapSchema<(typeof AutomationModel)[k]>
}
