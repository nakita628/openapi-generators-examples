import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const schemaResponsesHandler = new Hono()
  .get('/schema_responses/', (c) => { throw new Error('Not implemented') })
  .post(
    '/schema_responses/',
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schema_responses/:schema_response_id',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schema_responses/:schema_response_id',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    sValidator(
      'param',
      z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    sValidator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    sValidator(
      'param',
      z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
