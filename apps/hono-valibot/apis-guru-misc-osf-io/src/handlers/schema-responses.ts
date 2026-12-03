import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const schemaResponsesHandler = new Hono()
  .get('/schema_responses/', (c) => { throw new Error('Not implemented') })
  .post(
    '/schema_responses/',
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                date_created: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was created'),
                  v.metadata({ readOnly: false }),
                ),
                date_modified: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was most recently changed.'),
                  v.metadata({ readOnly: false }),
                ),
                date_submitted: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was submitted for approval.'),
                  v.metadata({ readOnly: false }),
                ),
                is_original_response: v.pipe(
                  v.boolean(),
                  v.description(
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                is_pending_current_user_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                reviews_state: v.pipe(
                  v.picklist(['initial', 'in_progress', 'approved', 'pending_moderation']),
                  v.description(
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                revision_justification: v.pipe(
                  v.string(),
                  v.description(
                    'A user provided string representing the reason a new Schema Response was needed.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                revision_responses: v.pipe(
                  v.object({}),
                  v.description(
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                  ),
                ),
                updated_response_keys: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('The properties of the Schema Response.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the Schema Response.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the detail page for a Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the Schema Response entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          relationships: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  actions: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'A link to the Registration Schema Actions endpoint for this Schema Response.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  initiated_by: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'A link to the User who initiated the creation of the Schema Response.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  registration: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the Registration for this Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                  registration_schema: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the Registration Schema for this Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description(
                'Links to other entities or entity collections that have a relationship to the file entity.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the Schema Response (`schema-response`).'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schema_responses/:schema_response_id',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schema_responses/:schema_response_id',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                date_created: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was created'),
                  v.metadata({ readOnly: false }),
                ),
                date_modified: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was most recently changed.'),
                  v.metadata({ readOnly: false }),
                ),
                date_submitted: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The date the Schema Response was submitted for approval.'),
                  v.metadata({ readOnly: false }),
                ),
                is_original_response: v.pipe(
                  v.boolean(),
                  v.description(
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                is_pending_current_user_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                reviews_state: v.pipe(
                  v.picklist(['initial', 'in_progress', 'approved', 'pending_moderation']),
                  v.description(
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                revision_justification: v.pipe(
                  v.string(),
                  v.description(
                    'A user provided string representing the reason a new Schema Response was needed.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                revision_responses: v.pipe(
                  v.object({}),
                  v.description(
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                  ),
                ),
                updated_response_keys: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('The properties of the Schema Response.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the Schema Response.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the detail page for a Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the Schema Response entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          relationships: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  actions: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'A link to the Registration Schema Actions endpoint for this Schema Response.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  initiated_by: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'A link to the User who initiated the creation of the Schema Response.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  registration: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the Registration for this Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                  registration_schema: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the Registration Schema for this Schema Response.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description(
                'Links to other entities or entity collections that have a relationship to the file entity.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the Schema Response (`schema-response`).'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    sValidator(
      'param',
      v.object({ schema_response_id: v.string(), schema_response_action_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    sValidator('param', v.object({ schema_response_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    sValidator(
      'param',
      v.object({ schema_response_id: v.string(), schema_response_block_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
