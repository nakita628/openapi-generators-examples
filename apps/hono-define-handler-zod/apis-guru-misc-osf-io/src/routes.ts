import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CollectionsAddMetadataBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({})
        .meta({
          examples: [
            {
              'application/json': {
                data: {
                  attributes: {
                    guid: 'test0',
                    subjects: '5fd228b7e64e1300aa99ee15',
                    volume: 'test',
                  },
                  type: 'collected-metadata',
                },
              },
            },
          ],
        }),
    },
  },
  required: true,
}
export const CollectionsLinkedNodesRelationshipsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z.object({}).meta({
        examples: [
          {
            data: [
              { id: 'guid0', type: 'linked_nodes' },
              { id: 'newid', type: 'linked_nodes' },
              { id: 'test2', type: 'linked_nodes' },
              { id: 'guid4', type: 'linked_nodes' },
            ],
          },
        ],
      }),
    },
  },
  required: true,
}
export const CollectionsLinkedRegistrationsRelationshipsBodyRequestBody = {
  content: {
    'application/json': {
      schema: z.object({}).meta({
        examples: [
          {
            data: [
              { id: 'guid0', type: 'linked_registrations' },
              { id: 'newid', type: 'linked_registrations' },
              { id: 'test2', type: 'linked_registrations' },
              { id: 'guid4', type: 'linked_registrations' },
            ],
          },
        ],
      }),
    },
  },
  required: true,
}
export const NodesContributorsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
    },
  },
  required: true,
}
export const NodesCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
                .meta({
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                }),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the node.', readOnly: false })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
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
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
            })
            .meta({ description: 'The properties of the node entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              html: z
                .url()
                .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              draft_registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_from: z
                .string()
                .meta({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                })
                .exactOptional(),
              preprints: z
                .string()
                .meta({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                })
                .exactOptional(),
              registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_node: z
                .string()
                .meta({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
    },
  },
  required: true,
}
export const NodesDraftRegistrationsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
    },
  },
  required: true,
}
export const RegistrationsPartialUpdateBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
    },
  },
  required: true,
}
export const SchemaResponsePpostBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
    },
  },
  required: true,
}

export const getHandler = defineHandler({})

export const getActionsIndexHandler = defineHandler({})

export const getAddonsIndexHandler = defineHandler({})

export const getCitationsStylesIndexHandler = defineHandler({})

export const getCitationsStylesStyleIdIndexHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
})

export const getCollectionsIndexHandler = defineHandler({})

export const postCollectionsIndexHandler = defineHandler({
  json: z
    .object({})
    .meta({
      examples: [
        { data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' } },
      ],
    }),
})

export const getCollectionsCollectionIdIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const deleteCollectionsCollectionIdIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const getCollectionsCollectionIdCollectedMetadataIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const postCollectionsCollectionIdCollectedMetadataIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          'application/json': {
            data: {
              attributes: { guid: 'test0', subjects: '5fd228b7e64e1300aa99ee15', volume: 'test' },
              type: 'collected-metadata',
            },
          },
        },
      ],
    }),
})

export const getCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: z.object({ collection_id: z.string(), cgm_id: z.string() }),
})

export const postCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: z.object({ collection_id: z.string(), cgm_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          'application/json': {
            data: {
              attributes: { guid: 'test0', subjects: '5fd228b7e64e1300aa99ee15', volume: 'test' },
              type: 'collected-metadata',
            },
          },
        },
      ],
    }),
})

export const deleteCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: z.object({ collection_id: z.string(), cgm_id: z.string() }),
})

export const getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler =
  defineHandler({ param: z.object({ collection_id: z.string(), cgm_id: z.string() }) })

export const postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler =
  defineHandler({
    param: z.object({ collection_id: z.string(), cgm_id: z.string() }),
    json: z
      .object({})
      .meta({
        examples: [
          { 'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } } },
        ],
      }),
  })

export const getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string(), cgm_id: z.string() }),
})

export const getCollectionsCollectionIdLinkedNodesHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const getCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const postCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: z.object({}).meta({
    examples: [
      {
        data: [
          { id: 'guid0', type: 'linked_nodes' },
          { id: 'newid', type: 'linked_nodes' },
          { id: 'test2', type: 'linked_nodes' },
          { id: 'guid4', type: 'linked_nodes' },
        ],
      },
    ],
  }),
})

export const deleteCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: z.object({}).meta({
    examples: [
      {
        data: [
          { id: 'guid0', type: 'linked_nodes' },
          { id: 'newid', type: 'linked_nodes' },
          { id: 'test2', type: 'linked_nodes' },
          { id: 'guid4', type: 'linked_nodes' },
        ],
      },
    ],
  }),
})

export const getCollectionsCollectionIdLinkedPreprintsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const getCollectionsCollectionIdLinkedRegistrationsIndexHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler = defineHandler(
  { param: z.object({ collection_id: z.string() }) },
)

export const postCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler =
  defineHandler({
    param: z.object({ collection_id: z.string() }),
    json: z.object({}).meta({
      examples: [
        {
          data: [
            { id: 'guid0', type: 'linked_registrations' },
            { id: 'newid', type: 'linked_registrations' },
            { id: 'test2', type: 'linked_registrations' },
            { id: 'guid4', type: 'linked_registrations' },
          ],
        },
      ],
    }),
  })

export const deleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler =
  defineHandler({
    param: z.object({ collection_id: z.string() }),
    json: z.object({}).meta({
      examples: [
        {
          data: [
            { id: 'guid0', type: 'linked_registrations' },
            { id: 'newid', type: 'linked_registrations' },
            { id: 'test2', type: 'linked_registrations' },
            { id: 'guid4', type: 'linked_registrations' },
          ],
        },
      ],
    }),
  })

export const getCommentsCommentIdIndexHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
})

export const putCommentsCommentIdIndexHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          data: {
            attributes: { content: 'changed comment content' },
            id: '{comment_id}',
            type: 'comments',
          },
        },
      ],
    }),
})

export const deleteCommentsCommentIdIndexHandler = defineHandler({
  param: z.object({ comment_id: z.string() }),
})

export const getDraftRegistrationsIndexHandler = defineHandler({})

export const postDraftRegistrationsIndexHandler = defineHandler({
  json: z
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
            .meta({ description: 'The description of the Draft Registration.', readOnly: false })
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
                    .meta({ description: 'A copyright holders for the license.', readOnly: true }),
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
        .meta({ description: 'The properties of the Draft Registration entity.', readOnly: false }),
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
})

export const getDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
})

export const deleteDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
})

export const patchDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
  json: z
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
})

export const getDraftRegistrationsDraftIdContributorsIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
})

export const postDraftRegistrationsDraftIdContributorsIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
  json: z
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
              description: "The permission level of the contributor. The default value is 'write'.",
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
})

export const getDraftRegistrationsDraftIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string(), user_id: z.string() }),
})

export const getDraftRegistrationsDraftIdInstitutionsIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
})

export const getDraftRegistrationsDraftIdSubjectsIndexHandler = defineHandler({
  param: z.object({ draft_id: z.string() }),
})

export const getFilesFileIdIndexHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
})

export const patchFilesFileIdIndexHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
      ],
    }),
})

export const getFilesFileIdVersionsIndexHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
})

export const getFilesFileIdVersionsVersionIdIndexHandler = defineHandler({
  param: z.object({ file_id: z.string(), version_id: z.string() }),
})

export const getInstitutionsIndexHandler = defineHandler({})

export const getInstitutionsInstitutionIdIndexHandler = defineHandler({
  param: z.object({ institution_id: z.string() }),
})

export const getInstitutionsInstitutionIdNodesIndexHandler = defineHandler({
  param: z.object({ institution_id: z.string() }),
})

export const getInstitutionsInstitutionIdRegistrationsIndexHandler = defineHandler({
  param: z.object({ institution_id: z.string() }),
})

export const getInstitutionsInstitutionIdUsersIndexHandler = defineHandler({
  param: z.object({ institution_id: z.string() }),
})

export const getLicenseLicenseIdIndexHandler = defineHandler({
  param: z.object({ license_id: z.string() }),
})

export const getLicensesIndexHandler = defineHandler({})

export const getLogsLogIdIndexHandler = defineHandler({ param: z.object({ log_id: z.string() }) })

export const getNodesIndexHandler = defineHandler({})

export const postNodesIndexHandler = defineHandler({
  json: z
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
            .meta({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
          collection: z
            .boolean()
            .meta({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_can_comment: z
            .boolean()
            .meta({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_permissions: z
            .array(z.string())
            .meta({
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            })
            .exactOptional(),
          date_created: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_modified: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of the node.', readOnly: false })
            .exactOptional(),
          fork: z
            .boolean()
            .meta({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          node_license: z
            .string()
            .meta({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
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
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            })
            .exactOptional(),
          registration: z
            .boolean()
            .meta({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            })
            .exactOptional(),
          template_from: z
            .string()
            .meta({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            })
            .exactOptional(),
          title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
        })
        .meta({ description: 'The properties of the node entity.', readOnly: false }),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
        .exactOptional(),
      links: z
        .object({
          html: z
            .url()
            .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
            .exactOptional(),
          self: z
            .url()
            .meta({
              description: 'A link to the canonical API endpoint of this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the node entity.',
          readOnly: true,
        })
        .exactOptional(),
      relationships: z
        .object({
          affiliated_institutions: z
            .string()
            .meta({
              description: 'A link to the list of institutions this node is affiliated with.',
              readOnly: true,
            })
            .exactOptional(),
          children: z
            .string()
            .meta({
              description: "A link to the list of this node's children (components).",
              readOnly: true,
            })
            .exactOptional(),
          citation: z
            .string()
            .meta({ description: 'A link to the citation details of this node.', readOnly: true })
            .exactOptional(),
          comments: z
            .string()
            .meta({ description: 'A link to the list of comments on this node.', readOnly: true })
            .exactOptional(),
          contributors: z
            .string()
            .meta({
              description: 'A link to the list of contributors on this node.',
              readOnly: true,
            })
            .exactOptional(),
          draft_registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
              readOnly: true,
            })
            .exactOptional(),
          files: z
            .string()
            .meta({
              description:
                'A link to the list of storage providers that have been enabled on this node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_from: z
            .string()
            .meta({
              description:
                'A link to the node which this node was forked from, if this node is a fork.',
              readOnly: true,
            })
            .exactOptional(),
          forks: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are forks of this node.',
              readOnly: true,
            })
            .exactOptional(),
          identifiers: z
            .string()
            .meta({
              description:
                'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
              readOnly: true,
            })
            .exactOptional(),
          license: z
            .string()
            .meta({
              description: 'A link to the license that has been applied to this node.',
              readOnly: true,
            })
            .exactOptional(),
          linked_nodes: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are linked to the current node.',
              readOnly: true,
            })
            .exactOptional(),
          logs: z
            .string()
            .meta({
              description: 'A link to the list of log actions pertaining to this node.',
              readOnly: true,
            })
            .exactOptional(),
          node_links: z
            .string()
            .meta({
              description:
                'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
              readOnly: true,
            })
            .exactOptional(),
          parent: z
            .string()
            .meta({
              description:
                'A link to the node that is the direct parent of the current node, if the current node is a child node.',
              readOnly: true,
            })
            .exactOptional(),
          preprints: z
            .string()
            .meta({
              description: 'A link to the list of preprints that this node relates to.',
              readOnly: true,
            })
            .exactOptional(),
          registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been created from this node.',
              readOnly: true,
            })
            .exactOptional(),
          root: z
            .string()
            .meta({
              description:
                'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
              readOnly: true,
            })
            .exactOptional(),
          template_node: z
            .string()
            .meta({
              description:
                'A link to the node that the current node was templated from, if the current node was created from a template.',
              readOnly: true,
            })
            .exactOptional(),
          view_only_links: z
            .string()
            .meta({
              description:
                'A link to the list of view only links that have been created for this node.',
              readOnly: true,
            })
            .exactOptional(),
          wikis: z
            .string()
            .meta({
              description: 'A link to the list of wiki pages for this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the node entity.',
          readOnly: false,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the node entity (`nodes`).',
          readOnly: false,
        }),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: { category: 'software', title: 'An Excellent Project Title' },
            type: 'nodes',
          },
        },
      ],
    }),
})

export const getNodesNodeIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const deleteNodesNodeIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const patchNodesNodeIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          data: {
            attributes: {
              description: 'An updated abstract.',
              public: true,
              tags: ['cancer biology', 'reproducibility'],
            },
            id: '{node_id}',
            type: 'nodes',
          },
        },
      ],
    }),
})

export const getNodesNodeIdAddonsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdAddonsProviderIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string() }),
})

export const patchNodesNodeIdAddonsProviderIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          data: {
            attributes: {
              external_account_id: '{account_id}',
              folder_id: '{folder_id}',
              folder_path: '{folder_path}',
              label: '{label}',
              url: '{url}',
            },
            id: '{provider}',
            type: 'node_addons',
          },
        },
      ],
    }),
})

export const getNodesNodeIdAddonsProviderFoldersIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string() }),
})

export const getNodesNodeIdChildrenIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const postNodesNodeIdChildrenIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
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
            .meta({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
          collection: z
            .boolean()
            .meta({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_can_comment: z
            .boolean()
            .meta({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_permissions: z
            .array(z.string())
            .meta({
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            })
            .exactOptional(),
          date_created: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_modified: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of the node.', readOnly: false })
            .exactOptional(),
          fork: z
            .boolean()
            .meta({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          node_license: z
            .string()
            .meta({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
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
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            })
            .exactOptional(),
          registration: z
            .boolean()
            .meta({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            })
            .exactOptional(),
          template_from: z
            .string()
            .meta({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            })
            .exactOptional(),
          title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
        })
        .meta({ description: 'The properties of the node entity.', readOnly: false }),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
        .exactOptional(),
      links: z
        .object({
          html: z
            .url()
            .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
            .exactOptional(),
          self: z
            .url()
            .meta({
              description: 'A link to the canonical API endpoint of this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the node entity.',
          readOnly: true,
        })
        .exactOptional(),
      relationships: z
        .object({
          affiliated_institutions: z
            .string()
            .meta({
              description: 'A link to the list of institutions this node is affiliated with.',
              readOnly: true,
            })
            .exactOptional(),
          children: z
            .string()
            .meta({
              description: "A link to the list of this node's children (components).",
              readOnly: true,
            })
            .exactOptional(),
          citation: z
            .string()
            .meta({ description: 'A link to the citation details of this node.', readOnly: true })
            .exactOptional(),
          comments: z
            .string()
            .meta({ description: 'A link to the list of comments on this node.', readOnly: true })
            .exactOptional(),
          contributors: z
            .string()
            .meta({
              description: 'A link to the list of contributors on this node.',
              readOnly: true,
            })
            .exactOptional(),
          draft_registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
              readOnly: true,
            })
            .exactOptional(),
          files: z
            .string()
            .meta({
              description:
                'A link to the list of storage providers that have been enabled on this node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_from: z
            .string()
            .meta({
              description:
                'A link to the node which this node was forked from, if this node is a fork.',
              readOnly: true,
            })
            .exactOptional(),
          forks: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are forks of this node.',
              readOnly: true,
            })
            .exactOptional(),
          identifiers: z
            .string()
            .meta({
              description:
                'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
              readOnly: true,
            })
            .exactOptional(),
          license: z
            .string()
            .meta({
              description: 'A link to the license that has been applied to this node.',
              readOnly: true,
            })
            .exactOptional(),
          linked_nodes: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are linked to the current node.',
              readOnly: true,
            })
            .exactOptional(),
          logs: z
            .string()
            .meta({
              description: 'A link to the list of log actions pertaining to this node.',
              readOnly: true,
            })
            .exactOptional(),
          node_links: z
            .string()
            .meta({
              description:
                'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
              readOnly: true,
            })
            .exactOptional(),
          parent: z
            .string()
            .meta({
              description:
                'A link to the node that is the direct parent of the current node, if the current node is a child node.',
              readOnly: true,
            })
            .exactOptional(),
          preprints: z
            .string()
            .meta({
              description: 'A link to the list of preprints that this node relates to.',
              readOnly: true,
            })
            .exactOptional(),
          registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been created from this node.',
              readOnly: true,
            })
            .exactOptional(),
          root: z
            .string()
            .meta({
              description:
                'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
              readOnly: true,
            })
            .exactOptional(),
          template_node: z
            .string()
            .meta({
              description:
                'A link to the node that the current node was templated from, if the current node was created from a template.',
              readOnly: true,
            })
            .exactOptional(),
          view_only_links: z
            .string()
            .meta({
              description:
                'A link to the list of view only links that have been created for this node.',
              readOnly: true,
            })
            .exactOptional(),
          wikis: z
            .string()
            .meta({
              description: 'A link to the list of wiki pages for this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the node entity.',
          readOnly: false,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the node entity (`nodes`).',
          readOnly: false,
        }),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: { category: 'software', title: 'An Excellent Project Title' },
            type: 'nodes',
          },
        },
      ],
    }),
})

export const getNodesNodeIdCitationIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdCitationStyleIdIndexHandler = defineHandler({
  param: z.object({ style_id: z.string(), node_id: z.string() }),
})

export const getNodesNodeIdCommentsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const postNodesNodeIdCommentsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
    .object({
      attributes: z
        .object({
          can_edit: z
            .boolean()
            .meta({
              description: 'Whether or not the current user has permission to edit this comment',
              readOnly: true,
            })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: 'The content of the comment.', readOnly: false })
            .exactOptional(),
          date_created: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the comment was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_modified: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          deleted: z
            .boolean()
            .meta({ description: 'Whether or not the comment is deleted.', readOnly: true })
            .exactOptional(),
          has_children: z
            .boolean()
            .meta({ description: 'Whether or not the comment has replies.', readOnly: true })
            .exactOptional(),
          has_report: z
            .boolean()
            .meta({
              description: 'Whether or not the comment the current user reported this as spam.',
              readOnly: true,
            })
            .exactOptional(),
          is_abuse: z
            .boolean()
            .meta({
              description: 'Whether or not the comment is flagged or confirmed spam.',
              readOnly: true,
            })
            .exactOptional(),
          is_ham: z
            .boolean()
            .meta({
              description: 'Whether or not an admin checked the legitimacy of this comment.',
              readOnly: true,
            })
            .exactOptional(),
          modified: z
            .boolean()
            .meta({ description: 'Whether or not the comment has been edited.', readOnly: true })
            .exactOptional(),
          page: z
            .string()
            .meta({
              description:
                'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'The properties of the comment entity.', readOnly: false })
        .exactOptional(),
      id: z.string().meta({ description: 'The identifier of the comment entity.', readOnly: true }),
      links: z
        .object({
          self: z
            .url()
            .meta({ description: 'A link to the detail page for the comment.', readOnly: true })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the comment entity.',
          readOnly: true,
        })
        .exactOptional(),
      relationships: z
        .object({
          node: z
            .url()
            .meta({ description: 'A relationship to the node the comment is on.', readOnly: true })
            .exactOptional(),
          replies: z
            .url()
            .meta({ description: 'A relationship to the replies to the comment.', readOnly: true })
            .exactOptional(),
          reports: z
            .url()
            .meta({
              description: 'A relationship to the reports connected to the comment.',
              readOnly: true,
            })
            .exactOptional(),
          target: z
            .url()
            .meta({ description: 'A relationship to the target of the comment.', readOnly: true })
            .exactOptional(),
          user: z
            .url()
            .meta({
              description: 'A relationship to the user who created the comment.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the comment entity.',
          readOnly: false,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the comment entity (`comments`).',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: { content: 'comment content' },
            relationships: { target: { data: { id: '{target_id}', type: '{target_type}' } } },
            type: 'comments',
          },
        },
      ],
    }),
})

export const getNodesNodeIdContributorsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const postNodesNodeIdContributorsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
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
              description: "The permission level of the contributor. The default value is 'write'.",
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
})

export const getNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), user_id: z.string() }),
})

export const deleteNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), user_id: z.string() }),
})

export const patchNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), user_id: z.string() }),
  json: z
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
              description: "The permission level of the contributor. The default value is 'write'.",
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
})

export const getNodesNodeIdDraftRegistrationsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const postNodesNodeIdDraftRegistrationsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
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
            .meta({ description: 'The description of the Draft Registration.', readOnly: false })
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
                    .meta({ description: 'A copyright holders for the license.', readOnly: true }),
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
        .meta({ description: 'The properties of the Draft Registration entity.', readOnly: false }),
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
})

export const getNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), draft_id: z.string() }),
})

export const deleteNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), draft_id: z.string() }),
})

export const patchNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), draft_id: z.string() }),
  json: z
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
            .meta({ description: 'The description of the Draft Registration.', readOnly: false })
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
                    .meta({ description: 'A copyright holders for the license.', readOnly: true }),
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
        .meta({ description: 'The properties of the Draft Registration entity.', readOnly: false }),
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
})

export const getNodesNodeIdFilesIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdFilesProvidersProviderIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string() }),
})

export const getNodesNodeIdFilesProviderIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string() }),
})

export const getNodesNodeIdFilesProviderPathIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), provider: z.string(), path: z.string() }),
})

export const getNodesNodeIdForksIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const postNodesNodeIdForksIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
  json: z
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
            .meta({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
          collection: z
            .boolean()
            .meta({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_can_comment: z
            .boolean()
            .meta({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            })
            .exactOptional(),
          current_user_permissions: z
            .array(z.string())
            .meta({
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            })
            .exactOptional(),
          date_created: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_modified: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of the node.', readOnly: false })
            .exactOptional(),
          fork: z
            .boolean()
            .meta({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          node_license: z
            .string()
            .meta({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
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
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            })
            .exactOptional(),
          registration: z
            .boolean()
            .meta({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            })
            .exactOptional(),
          template_from: z
            .string()
            .meta({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            })
            .exactOptional(),
          title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
        })
        .meta({ description: 'The properties of the node entity.', readOnly: false }),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
        .exactOptional(),
      links: z
        .object({
          html: z
            .url()
            .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
            .exactOptional(),
          self: z
            .url()
            .meta({
              description: 'A link to the canonical API endpoint of this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the node entity.',
          readOnly: true,
        })
        .exactOptional(),
      relationships: z
        .object({
          affiliated_institutions: z
            .string()
            .meta({
              description: 'A link to the list of institutions this node is affiliated with.',
              readOnly: true,
            })
            .exactOptional(),
          children: z
            .string()
            .meta({
              description: "A link to the list of this node's children (components).",
              readOnly: true,
            })
            .exactOptional(),
          citation: z
            .string()
            .meta({ description: 'A link to the citation details of this node.', readOnly: true })
            .exactOptional(),
          comments: z
            .string()
            .meta({ description: 'A link to the list of comments on this node.', readOnly: true })
            .exactOptional(),
          contributors: z
            .string()
            .meta({
              description: 'A link to the list of contributors on this node.',
              readOnly: true,
            })
            .exactOptional(),
          draft_registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
              readOnly: true,
            })
            .exactOptional(),
          files: z
            .string()
            .meta({
              description:
                'A link to the list of storage providers that have been enabled on this node.',
              readOnly: true,
            })
            .exactOptional(),
          forked_from: z
            .string()
            .meta({
              description:
                'A link to the node which this node was forked from, if this node is a fork.',
              readOnly: true,
            })
            .exactOptional(),
          forks: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are forks of this node.',
              readOnly: true,
            })
            .exactOptional(),
          identifiers: z
            .string()
            .meta({
              description:
                'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
              readOnly: true,
            })
            .exactOptional(),
          license: z
            .string()
            .meta({
              description: 'A link to the license that has been applied to this node.',
              readOnly: true,
            })
            .exactOptional(),
          linked_nodes: z
            .string()
            .meta({
              description: 'A link to the list of nodes that are linked to the current node.',
              readOnly: true,
            })
            .exactOptional(),
          logs: z
            .string()
            .meta({
              description: 'A link to the list of log actions pertaining to this node.',
              readOnly: true,
            })
            .exactOptional(),
          node_links: z
            .string()
            .meta({
              description:
                'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
              readOnly: true,
            })
            .exactOptional(),
          parent: z
            .string()
            .meta({
              description:
                'A link to the node that is the direct parent of the current node, if the current node is a child node.',
              readOnly: true,
            })
            .exactOptional(),
          preprints: z
            .string()
            .meta({
              description: 'A link to the list of preprints that this node relates to.',
              readOnly: true,
            })
            .exactOptional(),
          registrations: z
            .string()
            .meta({
              description:
                'A link to the list of registrations that have been created from this node.',
              readOnly: true,
            })
            .exactOptional(),
          root: z
            .string()
            .meta({
              description:
                'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
              readOnly: true,
            })
            .exactOptional(),
          template_node: z
            .string()
            .meta({
              description:
                'A link to the node that the current node was templated from, if the current node was created from a template.',
              readOnly: true,
            })
            .exactOptional(),
          view_only_links: z
            .string()
            .meta({
              description:
                'A link to the list of view only links that have been created for this node.',
              readOnly: true,
            })
            .exactOptional(),
          wikis: z
            .string()
            .meta({
              description: 'A link to the list of wiki pages for this node.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the node entity.',
          readOnly: false,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the node entity (`nodes`).',
          readOnly: false,
        }),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: { category: 'software', title: 'An Excellent Project Title' },
            type: 'nodes',
          },
        },
      ],
    }),
})

export const getNodesNodeIdIdentifiersIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdInstitutionsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdLinkedNodesIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdLogsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdPreprintsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdRegistrationsIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdViewOnlyLinksIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getNodesNodeIdViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: z.object({ node_id: z.string(), link_id: z.string() }),
})

export const getNodesNodeIdWikisIndexHandler = defineHandler({
  param: z.object({ node_id: z.string() }),
})

export const getPreprintProvidersIndexHandler = defineHandler({})

export const getPreprintProvidersPreprintProviderIdIndexHandler = defineHandler({
  param: z.object({ preprint_provider_id: z.string() }),
})

export const getPreprintProvidersPreprintProviderIdLicensesIndexHandler = defineHandler({
  param: z.object({ preprint_provider_id: z.string() }),
})

export const getPreprintProvidersPreprintProviderIdPreprintsIndexHandler = defineHandler({
  param: z.object({ preprint_provider_id: z.string() }),
})

export const getPreprintProvidersPreprintProviderIdTaxonomiesIndexHandler = defineHandler({
  param: z.object({ preprint_provider_id: z.string() }),
})

export const getPreprintsIndexHandler = defineHandler({})

export const postPreprintsIndexHandler = defineHandler({
  json: z
    .object({
      attributes: z
        .object({
          date_created: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the preprint was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_modified: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          date_published: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the preprint was published, as an iso8601 formatted timestamp.',
              readOnly: true,
            })
            .exactOptional(),
          doi: z
            .string()
            .meta({
              description:
                'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
              readOnly: false,
            })
            .exactOptional(),
          is_preprint_orphan: z
            .boolean()
            .meta({
              description:
                "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
              readOnly: true,
            })
            .exactOptional(),
          license_record: z
            .string()
            .meta({
              description:
                'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
              readOnly: false,
            })
            .exactOptional(),
          subjects: z
            .array(z.string())
            .meta({
              description:
                'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({ description: 'The properties of the preprint entity.', readOnly: false })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The identifier of the preprint entity.', readOnly: true })
        .exactOptional(),
      links: z
        .object({
          doi: z
            .url()
            .meta({
              description:
                'The URL representation of the DOI entered by the user for the preprint manuscript.',
              readOnly: true,
            })
            .exactOptional(),
          html: z
            .url()
            .meta({
              description:
                'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            })
            .exactOptional(),
          preprint_doi: z
            .url()
            .meta({
              description: 'The URL representation of the OSF assigned DOI for the preprint.',
              readOnly: true,
            })
            .exactOptional(),
          self: z
            .url()
            .meta({ description: 'A link to the detail page for the preprint.', readOnly: true })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the preprint entity.',
          readOnly: true,
        })
        .exactOptional(),
      relationships: z
        .object({
          bibliographic_contributors: z
            .string()
            .meta({
              description:
                'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
              readOnly: false,
            })
            .exactOptional(),
          citation: z
            .string()
            .meta({
              description: 'A relationship to the citation of the preprint.',
              readOnly: true,
            })
            .exactOptional(),
          identifiers: z
            .string()
            .meta({
              description: 'A relationship to the identifiers associated with the preprint.',
              readOnly: true,
            })
            .exactOptional(),
          license: z
            .string()
            .meta({
              description: 'A relationship to the license that has been applied to the preprint.',
              readOnly: false,
            })
            .exactOptional(),
          node: z
            .string()
            .meta({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: false,
            }),
          primary_file: z
            .string()
            .meta({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
          provider: z
            .string()
            .meta({
              description:
                'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
              readOnly: false,
            }),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the preprint entity.',
          readOnly: false,
        }),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the preprint entity (`preprints`).',
          readOnly: false,
        }),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: {},
            relationships: {
              node: { data: { id: '{node_id}', type: 'nodes' } },
              primary_file: { data: { id: '{primary_file_id}', type: 'primary_files' } },
              provider: { data: { id: '{preprint_provider_id}', type: 'providers' } },
            },
          },
        },
      ],
    }),
})

export const getPreprintsPreprintIdIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
})

export const patchPreprintsPreprintIdIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
  json: z
    .object({})
    .meta({
      examples: [
        {
          data: {
            attributes: { doi: '{doi}' },
            id: '{preprint_id}',
            relationships: { primary_file: { data: { id: '{file_id}', type: 'primary_files' } } },
          },
        },
      ],
    }),
})

export const getPreprintsPreprintIdBibliographicContributorsIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
})

export const getPreprintsPreprintIdCitationIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
})

export const getPreprintsPreprintIdCitationStyleIdIndexHandler = defineHandler({
  param: z.object({ style_id: z.string(), preprint_id: z.string() }),
})

export const getPreprintsPreprintIdContributorsIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
})

export const postPreprintsPreprintIdContributorsIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string() }),
  json: z.object({
    attributes: z
      .object({
        bibliographic: z
          .boolean()
          .meta({
            description:
              'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
            readOnly: false,
          })
          .exactOptional(),
        index: z
          .int()
          .meta({
            description:
              "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
            readOnly: false,
          })
          .exactOptional(),
        permission: z
          .enum(['read', 'write', 'admin'])
          .meta({
            description: "The permission level of the contributor. The default value is 'write'.",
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
          'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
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
        readOnly: true,
      }),
    type: z
      .string()
      .meta({
        description: 'The type identifier of the contributor entity (`contributors`).',
        readOnly: true,
      }),
  }),
})

export const getPreprintsPreprintIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ preprint_id: z.string(), user_id: z.string() }),
})

export const getRegistrationsIndexHandler = defineHandler({})

export const getRegistrationsRegistrationIdIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const patchRegistrationsRegistrationIdIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
  json: z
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
              description: 'Whether or not this registration represents a fork of another node.',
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
              description: 'A dictionary with supplemental registration questions and responses.',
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
              description: 'The title of the registration schema this registration conforms to.',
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
            .meta({ description: "A link to the registration's page on the OSF.", readOnly: true })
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
})

export const getRegistrationsRegistrationIdChildrenIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdCitationsIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdCitationsCitationIdIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string(), citation_id: z.string() }),
})

export const getRegistrationsRegistrationIdCommentsIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdContributorsIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdContributorsUserIdIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string(), user_id: z.string() }),
})

export const getRegistrationsRegistrationIdFilesIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdFilesProviderIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string(), provider: z.string() }),
})

export const getRegistrationsRegistrationIdFilesProviderPathIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string(), provider: z.string(), path: z.string() }),
})

export const getRegistrationsRegistrationIdForksIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const postRegistrationsRegistrationIdForksIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
  json: z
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
              description: 'Whether or not this registration represents a fork of another node.',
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
              description: 'A dictionary with supplemental registration questions and responses.',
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
              description: 'The title of the registration schema this registration conforms to.',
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
            .meta({ description: "A link to the registration's page on the OSF.", readOnly: true })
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
})

export const getRegistrationsRegistrationIdIdentifiersIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdInstitutionsIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdLinkedNodesIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdLogsIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdViewOnlyLinksIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string(), link_id: z.string() }),
})

export const getRegistrationsRegistrationIdWikisIndexHandler = defineHandler({
  param: z.object({ registration_id: z.string() }),
})

export const getSchemaResponsesIndexHandler = defineHandler({})

export const postSchemaResponsesIndexHandler = defineHandler({
  json: z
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
              description: 'A link to the User who initiated the creation of the Schema Response.',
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
})

export const getSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
})

export const deleteSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
})

export const patchSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
  json: z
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
              description: 'A link to the User who initiated the creation of the Schema Response.',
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
})

export const getSchemaResponsesSchemaResponseIdActionsIndexHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
})

export const postSchemaResponsesSchemaResponseIdActionsIndexHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
})

export const getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdHandler = defineHandler(
  { param: z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() }) },
)

export const getSchemaResponsesSchemaResponseIdSchemaBlocksIndexHandler = defineHandler({
  param: z.object({ schema_response_id: z.string() }),
})

export const getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdHandler =
  defineHandler({
    param: z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() }),
  })

export const getSchemasRegistrationsIndexHandler = defineHandler({})

export const getSchemasRegistrationsRegistrationSchemaIdHandler = defineHandler({
  param: z.object({ registration_schema_id: z.string() }),
})

export const getTaxonomiesIndexHandler = defineHandler({})

export const getTaxonomiesTaxonomyIdIndexHandler = defineHandler({
  param: z.object({ taxonomy_id: z.string() }),
})

export const getUsersIndexHandler = defineHandler({})

export const getUsersUserIdIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const patchUsersUserIdIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z
    .object({
      attributes: z
        .object({
          active: z
            .boolean()
            .meta({ description: 'Whether or not the user is an active user.', readOnly: true }),
          date_registered: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The time at which the user registered their account, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          family_name: z
            .string()
            .meta({
              description: 'The family name of the user, used for bibliographic citations.',
              readOnly: false,
            })
            .exactOptional(),
          full_name: z
            .string()
            .meta({
              description: 'The full name of the user, used for display on the OSF.',
              readOnly: false,
            }),
          given_name: z
            .string()
            .meta({
              description: 'The given name of the user, used for bibliographic citations.',
              readOnly: false,
            })
            .exactOptional(),
          locale: z
            .string()
            .meta({ description: "The user's locale, e.g. 'en_US'.", readOnly: false })
            .exactOptional(),
          middle_names: z
            .string()
            .meta({
              description: 'The middle names of the user, used for bibliographic citations.',
              readOnly: false,
            })
            .exactOptional(),
          suffix: z
            .string()
            .meta({
              description: 'The suffix of the user, used for bibliographic citations.',
              readOnly: false,
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: "The user's timezone, e.g. 'Etc/UTC'.", readOnly: false })
            .exactOptional(),
        })
        .meta({ description: 'The properties of the user entity.', readOnly: false }),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the user entity.', readOnly: true }),
      links: z
        .object({
          html: z
            .url()
            .meta({ description: "A link to the user's profile page on the OSF.", readOnly: true })
            .exactOptional(),
          profile_image: z
            .url()
            .meta({ description: "A link to the user's profile image.", readOnly: true })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the user entity.',
          readOnly: true,
        }),
      relationships: z
        .object({
          institutions: z
            .string()
            .meta({
              description: 'A link to the list of institutions the user is affiliated with.',
              readOnly: true,
            })
            .exactOptional(),
          nodes: z
            .string()
            .meta({
              description: 'A link to the list of nodes the user is a contributor to.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'URLs to other entities or entity collections that have a relationship to the user entity.',
          readOnly: true,
        }),
      type: z
        .string()
        .meta({ description: 'The type identifier of the user entity (`users`).', readOnly: true }),
    })
    .meta({
      examples: [
        {
          data: {
            attributes: { full_name: 'Casey M. Rollins', middle_names: 'Marie' },
            id: '{user_id}',
            type: 'users',
          },
        },
      ],
    }),
})

export const getUsersUserIdAddonsIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getUsersUserIdAddonsProviderIndexHandler = defineHandler({
  param: z.object({ user_id: z.string(), provider: z.string() }),
})

export const getUsersUserIdAddonsProviderAccountsIndexHandler = defineHandler({
  param: z.object({ user_id: z.string(), provider: z.string() }),
})

export const getUsersUserIdAddonsProviderAccountsAccountIdIndexHandler = defineHandler({
  param: z.object({ user_id: z.string(), provider: z.string(), account_id: z.string() }),
})

export const getUsersUserIdInstitutionsIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getUsersUserIdNodesIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getUsersUserIdPreprintsIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getUsersUserIdRegistrationsIndexHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const getViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: z.object({ link_id: z.string() }),
})

export const getViewOnlyLinksLinkIdNodesIndexHandler = defineHandler({
  param: z.object({ link_id: z.string() }),
})

export const getWikisWikiIdIndexHandler = defineHandler({
  param: z.object({ wiki_id: z.string() }),
})

export const getWikisWikiIdContentIndexHandler = defineHandler({
  param: z.object({ wiki_id: z.string() }),
})
