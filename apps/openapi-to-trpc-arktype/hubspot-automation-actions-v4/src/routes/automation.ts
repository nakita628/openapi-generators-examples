import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CollectionResponsePublicActionDefinitionForwardPagingSchema,
  CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
  CollectionResponsePublicActionRevisionForwardPagingSchema,
  OutputFieldDefinitionSchema,
  PublicActionDefinitionRequiresObjectResponseSchema,
  PublicActionDefinitionSchema,
  PublicActionFunctionIdentifierSchema,
  PublicActionFunctionSchema,
  PublicActionLabelsSchema,
  PublicActionRevisionSchema,
  PublicConditionalSingleFieldDependencySchema,
  PublicExecutionTranslationRuleSchema,
  PublicInputFieldDefinitionSchema,
  PublicObjectRequestOptionsSchema,
  PublicSingleFieldDependencySchema,
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationActions202609AppId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponsePublicActionDefinitionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        actionUrl: type('string').describe('The URL endpoint where the action is executed.'),
        'archivedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The timestamp indicating when the action was archived.'),
        'executionRules?': type(PublicExecutionTranslationRuleSchema)
          .array()
          .describe(
            'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
          ),
        functions: type(PublicActionFunctionSchema)
          .array()
          .describe(
            'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
          ),
        'inputFieldDependencies?': type(
          type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
        )
          .array()
          .describe(
            'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
          ),
        inputFields: type(PublicInputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
          ),
        labels: type({ '[string]': PublicActionLabelsSchema }).describe(
          'Holds various labels associated with the action, including names and descriptions.',
        ),
        'objectRequestOptions?': PublicObjectRequestOptionsSchema,
        objectTypes: type('string[]').describe(
          'An array of strings representing the types of objects associated with the action.',
        ),
        'outputFields?': type(OutputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of OutputFieldDefinition objects specifying the output fields of the action.',
          ),
        published: type('boolean').describe(
          'Indicates whether the action is published and available for use.',
        ),
      }),
    )
    .output(PublicActionDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        'archived?': 'boolean',
      }),
    )
    .output(PublicActionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        'actionUrl?': type('string').describe('The URL endpoint where the action is executed.'),
        'executionRules?': type(PublicExecutionTranslationRuleSchema)
          .array()
          .describe(
            'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
          ),
        'inputFieldDependencies?': type(
          type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
        )
          .array()
          .describe(
            'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
          ),
        'inputFields?': type(PublicInputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
          ),
        'labels?': type({ '[string]': PublicActionLabelsSchema }).describe(
          'Contains labels for the action, including names and descriptions.',
        ),
        'objectRequestOptions?': PublicObjectRequestOptionsSchema,
        'objectTypes?': type('string[]').describe(
          'An array of strings representing the types of objects associated with the action.',
        ),
        'outputFields?': type(OutputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
          ),
        'published?': type('boolean').describe(
          'Indicates whether the action is published and available for use.',
        ),
      }),
    )
    .output(PublicActionDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctions: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
      }),
    )
    .output(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .output(PublicActionFunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .output(PublicActionFunctionIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .output(PublicActionFunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .output(PublicActionFunctionIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        functionId: 'string',
        functionType:
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
      }),
    )
    .output(PublicActionDefinitionRequiresObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        requiresObject: type('boolean').describe(
          'Indicates whether a custom action definition requires an associated object.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisions: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponsePublicActionRevisionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        definitionId: 'string',
        revisionId: 'string',
      }),
    )
    .output(PublicActionRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609Complete: t.procedure
    .input(BatchInputCallbackCompletionBatchRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609CallbackIdComplete: t.procedure
    .input(
      type({
        callbackId: 'string',
        'failureReasonType?': type('string').describe(
          'Indicates the reason for the failure of a callback completion.',
        ),
        outputFields: type({ '[string]': 'string' }).describe(
          'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
        ),
        typedOutputs: type({}).describe(
          'Holds the typed outputs related to the callback, structured as an object.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
