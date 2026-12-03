import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const schemaResponsesRouter = t.router({
  getSchemaResponses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSchemaResponses: t.procedure
    .input(
      type({
        attributes: type({
          'date_created?': type('number.integer').describe(
            'The date the Schema Response was created',
          ),
          'date_modified?': type('number.integer').describe(
            'The date the Schema Response was most recently changed.',
          ),
          'date_submitted?': type('number.integer').describe(
            'The date the Schema Response was submitted for approval.',
          ),
          'is_original_response?': type('boolean').describe(
            'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
          ),
          'is_pending_current_user_approval?': type('boolean').describe(
            'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
          ),
          'reviews_state?': type(
            "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
          ).describe(
            'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
          ),
          'revision_justification?': type('string').describe(
            'A user provided string representing the reason a new Schema Response was needed.',
          ),
          'revision_responses?': type({}).describe(
            'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
          ),
          'updated_response_keys?': type('unknown[]').describe(
            'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
          ),
        }).describe('The properties of the Schema Response.'),
        'id?': type('string').describe('The unique identifier of the Schema Response.'),
        'links?': type({
          'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
        }).describe('URLs to alternative representations of the Schema Response entity.'),
        'relationships?': type({
          'actions?': type('string.url').describe(
            'A link to the Registration Schema Actions endpoint for this Schema Response.',
          ),
          'initiated_by?': type('string.url').describe(
            'A link to the User who initiated the creation of the Schema Response.',
          ),
          'registration?': type('string.url').describe(
            'A link to the Registration for this Schema Response.',
          ),
          'registration_schema?': type('string.url').describe(
            'A link to the Registration Schema for this Schema Response.',
          ),
        }).describe(
          'Links to other entities or entity collections that have a relationship to the file entity.',
        ),
        type: type('string').describe(
          'The type identifier of the Schema Response (`schema-response`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseId: t.procedure
    .input(type({ schema_response_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaResponsesSchemaResponseId: t.procedure
    .input(type({ schema_response_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaResponsesSchemaResponseId: t.procedure
    .input(
      type({
        schema_response_id: 'string',
        attributes: type({
          'date_created?': type('number.integer').describe(
            'The date the Schema Response was created',
          ),
          'date_modified?': type('number.integer').describe(
            'The date the Schema Response was most recently changed.',
          ),
          'date_submitted?': type('number.integer').describe(
            'The date the Schema Response was submitted for approval.',
          ),
          'is_original_response?': type('boolean').describe(
            'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
          ),
          'is_pending_current_user_approval?': type('boolean').describe(
            'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
          ),
          'reviews_state?': type(
            "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
          ).describe(
            'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
          ),
          'revision_justification?': type('string').describe(
            'A user provided string representing the reason a new Schema Response was needed.',
          ),
          'revision_responses?': type({}).describe(
            'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
          ),
          'updated_response_keys?': type('unknown[]').describe(
            'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
          ),
        }).describe('The properties of the Schema Response.'),
        'id?': type('string').describe('The unique identifier of the Schema Response.'),
        'links?': type({
          'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
        }).describe('URLs to alternative representations of the Schema Response entity.'),
        'relationships?': type({
          'actions?': type('string.url').describe(
            'A link to the Registration Schema Actions endpoint for this Schema Response.',
          ),
          'initiated_by?': type('string.url').describe(
            'A link to the User who initiated the creation of the Schema Response.',
          ),
          'registration?': type('string.url').describe(
            'A link to the Registration for this Schema Response.',
          ),
          'registration_schema?': type('string.url').describe(
            'A link to the Registration Schema for this Schema Response.',
          ),
        }).describe(
          'Links to other entities or entity collections that have a relationship to the file entity.',
        ),
        type: type('string').describe(
          'The type identifier of the Schema Response (`schema-response`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(type({ schema_response_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(type({ schema_response_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId: t.procedure
    .input(type({ schema_response_id: 'string', schema_response_action_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocks: t.procedure
    .input(type({ schema_response_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId: t.procedure
    .input(type({ schema_response_id: 'string', schema_response_block_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
