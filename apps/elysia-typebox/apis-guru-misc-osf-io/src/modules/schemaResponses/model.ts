import { t, type UnwrapSchema } from 'elysia'

export const SchemaResponsesModel = {
  schema_response_ppostBody: t.Object(
    {
      attributes: t.Object(
        {
          date_created: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was created',
              readOnly: false,
            }),
          ),
          date_modified: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was most recently changed.',
              readOnly: false,
            }),
          ),
          date_submitted: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was submitted for approval.',
              readOnly: false,
            }),
          ),
          is_original_response: t.Optional(
            t.Boolean({
              description:
                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
              readOnly: false,
            }),
          ),
          is_pending_current_user_approval: t.Optional(
            t.Boolean({
              description:
                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
              readOnly: false,
            }),
          ),
          reviews_state: t.Optional(
            t.UnionEnum(['initial', 'in_progress', 'approved', 'pending_moderation'], {
              description:
                'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
              readOnly: false,
              default: undefined,
            }),
          ),
          revision_justification: t.Optional(
            t.String({
              description:
                'A user provided string representing the reason a new Schema Response was needed.',
              readOnly: false,
            }),
          ),
          revision_responses: t.Optional(
            t.Object(
              {},
              {
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              },
            ),
          ),
          updated_response_keys: t.ReadonlyOptional(
            t.Array(t.Unknown(), {
              description:
                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
              readOnly: true,
            }),
          ),
        },
        {
          title: 'Attributes',
          description: 'The properties of the Schema Response.',
          readOnly: false,
        },
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The unique identifier of the Schema Response.', readOnly: true }),
      ),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.String({
                description: 'A link to the detail page for a Schema Response.',
                readOnly: false,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the Schema Response entity.',
            readOnly: false,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            actions: t.Optional(
              t.String({
                description:
                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                readOnly: false,
              }),
            ),
            initiated_by: t.Optional(
              t.String({
                description:
                  'A link to the User who initiated the creation of the Schema Response.',
                readOnly: false,
              }),
            ),
            registration: t.Optional(
              t.String({
                description: 'A link to the Registration for this Schema Response.',
                readOnly: false,
              }),
            ),
            registration_schema: t.Optional(
              t.String({
                description: 'A link to the Registration Schema for this Schema Response.',
                readOnly: false,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'Links to other entities or entity collections that have a relationship to the file entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.String({
        description: 'The type identifier of the Schema Response (`schema-response`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: {
            revision_justification: 'I made a mistake.',
            revision_responses: { Q1: 'updated response' },
          },
          type: 'schema-responses',
        },
      },
      title: 'Schema Responses',
    },
  ),
  schema_responses_readParams: t.Object({ schema_response_id: t.String() }),
  schema_response_deleteParams: t.Object({ schema_response_id: t.String() }),
  schema_response_patchParams: t.Object({ schema_response_id: t.String() }),
  schema_response_patchBody: t.Object(
    {
      attributes: t.Object(
        {
          date_created: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was created',
              readOnly: false,
            }),
          ),
          date_modified: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was most recently changed.',
              readOnly: false,
            }),
          ),
          date_submitted: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The date the Schema Response was submitted for approval.',
              readOnly: false,
            }),
          ),
          is_original_response: t.Optional(
            t.Boolean({
              description:
                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
              readOnly: false,
            }),
          ),
          is_pending_current_user_approval: t.Optional(
            t.Boolean({
              description:
                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
              readOnly: false,
            }),
          ),
          reviews_state: t.Optional(
            t.UnionEnum(['initial', 'in_progress', 'approved', 'pending_moderation'], {
              description:
                'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
              readOnly: false,
              default: undefined,
            }),
          ),
          revision_justification: t.Optional(
            t.String({
              description:
                'A user provided string representing the reason a new Schema Response was needed.',
              readOnly: false,
            }),
          ),
          revision_responses: t.Optional(
            t.Object(
              {},
              {
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              },
            ),
          ),
          updated_response_keys: t.ReadonlyOptional(
            t.Array(t.Unknown(), {
              description:
                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
              readOnly: true,
            }),
          ),
        },
        {
          title: 'Attributes',
          description: 'The properties of the Schema Response.',
          readOnly: false,
        },
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The unique identifier of the Schema Response.', readOnly: true }),
      ),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.String({
                description: 'A link to the detail page for a Schema Response.',
                readOnly: false,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the Schema Response entity.',
            readOnly: false,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            actions: t.Optional(
              t.String({
                description:
                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                readOnly: false,
              }),
            ),
            initiated_by: t.Optional(
              t.String({
                description:
                  'A link to the User who initiated the creation of the Schema Response.',
                readOnly: false,
              }),
            ),
            registration: t.Optional(
              t.String({
                description: 'A link to the Registration for this Schema Response.',
                readOnly: false,
              }),
            ),
            registration_schema: t.Optional(
              t.String({
                description: 'A link to the Registration Schema for this Schema Response.',
                readOnly: false,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'Links to other entities or entity collections that have a relationship to the file entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.String({
        description: 'The type identifier of the Schema Response (`schema-response`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: {
            revision_justification: 'I made a mistake.',
            revision_responses: { Q1: 'updated response' },
          },
          type: 'schema-responses',
        },
      },
      title: 'Schema Responses',
    },
  ),
  schema_response_action_readParams: t.Object({ schema_response_id: t.String() }),
  postSchema_responsesBySchema_response_idActionsParams: t.Object({
    schema_response_id: t.String(),
  }),
  getSchema_responsesBySchema_response_idActionsBySchema_response_action_idParams: t.Object({
    schema_response_id: t.String(),
    schema_response_action_id: t.String(),
  }),
  schema_response_blocks_readParams: t.Object({ schema_response_id: t.String() }),
  getSchema_responsesBySchema_response_idSchema_blocksBySchema_response_block_idParams: t.Object({
    schema_response_id: t.String(),
    schema_response_block_id: t.String(),
  }),
} as const

export type SchemaResponsesModel = {
  [k in keyof typeof SchemaResponsesModel]: UnwrapSchema<(typeof SchemaResponsesModel)[k]>
}
