import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const draftRegistrationsHandler = new Hono()
  .get('/draft_registrations/', (c) => { throw new Error('Not implemented') })
  .post(
    '/draft_registrations/',
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .string()
                .meta({ description: 'The category of the Draft Registration.', readOnly: false })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_initiated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_updated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              has_project: z
                .boolean()
                .meta({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .object({
                  copyright_holders: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'A copyright holders for the license.',
                          readOnly: true,
                        }),
                    )
                    .meta({
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    })
                    .exactOptional(),
                  year: z
                    .int()
                    .meta({ description: 'The year the copyright was made.', readOnly: false })
                    .exactOptional(),
                })
                .exactOptional(),
              registration_metadata: z
                .object({})
                .meta({
                  description: 'This is a legacy format for `registration_responses`.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary of question IDs and responses from the registration schema.',
                  readOnly: false,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the Draft Registration.', readOnly: false })
                .exactOptional(),
            })
            .meta({
              description: 'The properties of the Draft Registration entity.',
              readOnly: false,
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the draft registration entity.',
              readOnly: true,
            }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the draft registration's page on the OSF.",
                  readOnly: true,
                }),
            })
            .meta({
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              branched_from: z
                .string()
                .meta({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                })
                .exactOptional(),
              initiator: z
                .string()
                .meta({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description:
                'The type identifier of the draft registration entity (`draft_registrations`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/',
    sValidator('param', z.object({ draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/draft_registrations/:draft_id/',
    sValidator('param', z.object({ draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/draft_registrations/:draft_id/',
    sValidator('param', z.object({ draft_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  registration_responses: { summary: 'Test Value' },
                  title: 'test title change',
                },
                id: '626ffc1ad90ebe0011fc7601',
                type: 'draft_registrations',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', z.object({ draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', z.object({ draft_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              bibliographic: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the contributor will be included in citations for the node. The default value is true.',
                  readOnly: false,
                })
                .exactOptional(),
              index: z
                .int()
                .meta({
                  description:
                    'The position of this contributor in the list of project contributors and in project citations.',
                  readOnly: false,
                })
                .exactOptional(),
              permission: z
                .enum(['read', 'write', 'admin'])
                .meta({
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                })
                .exactOptional(),
              unregistered_contributor: z
                .string()
                .meta({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the contributor entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              readOnly: true,
            })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              node: z
                .string()
                .meta({
                  description:
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                }),
              user: z
                .string()
                .meta({
                  description:
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  readOnly: false,
                }),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the contributor entity.',
              readOnly: false,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the contributor entity (`contributors`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/:user_id/',
    sValidator('param', z.object({ draft_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    sValidator('param', z.object({ draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    sValidator('param', z.object({ draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
