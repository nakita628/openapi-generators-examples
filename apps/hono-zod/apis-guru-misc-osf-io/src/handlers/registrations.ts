import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registrationsHandler = new Hono()
  .get('/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/registrations/:registration_id/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrations/:registration_id/',
    sValidator('param', z.object({ registration_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
                  'analysis',
                  'communication',
                  'data',
                  'hypothesis',
                  'instrumentation',
                  'methods and measures',
                  'procedure',
                  'project',
                  'software',
                  'other',
                ])
                .meta({ description: 'The category of the registered node.', readOnly: true })
                .exactOptional(),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_registered: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_withdrawn: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the registered node.', readOnly: true })
                .exactOptional(),
              embargo_end_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                })
                .exactOptional(),
              pending_embargo_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_registration_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_withdrawal: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                })
                .exactOptional(),
              registered_meta: z
                .string()
                .meta({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_supplement: z
                .string()
                .meta({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the registered node.', readOnly: true })
                .exactOptional(),
              withdrawal_justification: z
                .string()
                .meta({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                })
                .exactOptional(),
              withdrawn: z
                .boolean()
                .meta({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the registration entity.', readOnly: true }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_by: z
                .string()
                .meta({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_from: z
                .string()
                .meta({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the registration entity (`registrations`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  draft_registration: '{draft_registration_id}',
                  lift_embargo: '2017-05-10T20:44:03.185000',
                  registration_choice: 'embargo',
                },
                type: 'registrations',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/children/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    sValidator('param', z.object({ registration_id: z.string(), citation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/comments/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    sValidator('param', z.object({ registration_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    sValidator('param', z.object({ registration_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    sValidator(
      'param',
      z.object({ registration_id: z.string(), provider: z.string(), path: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/forks/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrations/:registration_id/forks/',
    sValidator('param', z.object({ registration_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
                  'analysis',
                  'communication',
                  'data',
                  'hypothesis',
                  'instrumentation',
                  'methods and measures',
                  'procedure',
                  'project',
                  'software',
                  'other',
                ])
                .meta({ description: 'The category of the registered node.', readOnly: true })
                .exactOptional(),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_registered: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_withdrawn: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the registered node.', readOnly: true })
                .exactOptional(),
              embargo_end_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                })
                .exactOptional(),
              pending_embargo_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_registration_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_withdrawal: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                })
                .exactOptional(),
              registered_meta: z
                .string()
                .meta({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_supplement: z
                .string()
                .meta({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the registered node.', readOnly: true })
                .exactOptional(),
              withdrawal_justification: z
                .string()
                .meta({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                })
                .exactOptional(),
              withdrawn: z
                .boolean()
                .meta({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the registration entity.', readOnly: true }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_by: z
                .string()
                .meta({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_from: z
                .string()
                .meta({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the registration entity (`registrations`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  draft_registration: '{draft_registration_id}',
                  lift_embargo: '2017-05-10T20:44:03.185000',
                  registration_choice: 'embargo',
                },
                type: 'registrations',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/institutions/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/logs/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    sValidator('param', z.object({ registration_id: z.string(), link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/wikis/',
    sValidator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
