import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const schemaResponsesHandler = new Hono()
  .get('/schema_responses/', (c) => { throw new Error('Not implemented') })
  .post(
    '/schema_responses/',
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              date_created: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was created',
                  readOnly: false,
                }),
              ),
              date_modified: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                }),
              ),
              date_submitted: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                }),
              ),
              is_original_response: Type.Optional(
                Type.Boolean({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                }),
              ),
              is_pending_current_user_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                }),
              ),
              reviews_state: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('initial'),
                    Type.Literal('in_progress'),
                    Type.Literal('approved'),
                    Type.Literal('pending_moderation'),
                  ],
                  {
                    description:
                      'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                    readOnly: false,
                  },
                ),
              ),
              revision_justification: Type.Optional(
                Type.String({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                }),
              ),
              revision_responses: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                  },
                ),
              ),
              updated_response_keys: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                }),
              ),
            },
            { description: 'The properties of the Schema Response.', readOnly: false },
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier of the Schema Response.',
              readOnly: true,
            }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the detail page for a Schema Response.',
                    readOnly: false,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the Schema Response entity.',
                readOnly: false,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                actions: Type.Optional(
                  Type.String({
                    description:
                      'A link to the Registration Schema Actions endpoint for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                initiated_by: Type.Optional(
                  Type.String({
                    description:
                      'A link to the User who initiated the creation of the Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration: Type.Optional(
                  Type.String({
                    description: 'A link to the Registration for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration_schema: Type.Optional(
                  Type.String({
                    description: 'A link to the Registration Schema for this Schema Response.',
                    readOnly: false,
                  }),
                ),
              },
              {
                description:
                  'Links to other entities or entity collections that have a relationship to the file entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.String({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schema_responses/:schema_response_id',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schema_responses/:schema_response_id',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              date_created: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was created',
                  readOnly: false,
                }),
              ),
              date_modified: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                }),
              ),
              date_submitted: Type.Optional(
                Type.Integer({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                }),
              ),
              is_original_response: Type.Optional(
                Type.Boolean({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                }),
              ),
              is_pending_current_user_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                }),
              ),
              reviews_state: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('initial'),
                    Type.Literal('in_progress'),
                    Type.Literal('approved'),
                    Type.Literal('pending_moderation'),
                  ],
                  {
                    description:
                      'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                    readOnly: false,
                  },
                ),
              ),
              revision_justification: Type.Optional(
                Type.String({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                }),
              ),
              revision_responses: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                  },
                ),
              ),
              updated_response_keys: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                }),
              ),
            },
            { description: 'The properties of the Schema Response.', readOnly: false },
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier of the Schema Response.',
              readOnly: true,
            }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the detail page for a Schema Response.',
                    readOnly: false,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the Schema Response entity.',
                readOnly: false,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                actions: Type.Optional(
                  Type.String({
                    description:
                      'A link to the Registration Schema Actions endpoint for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                initiated_by: Type.Optional(
                  Type.String({
                    description:
                      'A link to the User who initiated the creation of the Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration: Type.Optional(
                  Type.String({
                    description: 'A link to the Registration for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration_schema: Type.Optional(
                  Type.String({
                    description: 'A link to the Registration Schema for this Schema Response.',
                    readOnly: false,
                  }),
                ),
              },
              {
                description:
                  'Links to other entities or entity collections that have a relationship to the file entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.String({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    tbValidator(
      'param',
      Type.Object({ schema_response_id: Type.String(), schema_response_action_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    tbValidator('param', Type.Object({ schema_response_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    tbValidator(
      'param',
      Type.Object({ schema_response_id: Type.String(), schema_response_block_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
