import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CollectionsAddMetadataBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({}),
          v.metadata({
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
        ),
      ),
    },
  },
  required: true,
}
export const CollectionsLinkedNodesRelationshipsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({}),
          v.metadata({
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
        ),
      ),
    },
  },
  required: true,
}
export const CollectionsLinkedRegistrationsRelationshipsBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({}),
          v.metadata({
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
        ),
      ),
    },
  },
  required: true,
}
export const NodesContributorsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            attributes: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    bibliographic: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether or not the contributor will be included in citations for the node. The default value is true.',
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    index: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The position of this contributor in the list of project contributors and in project citations.',
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    permission: v.pipe(
                      v.picklist(['read', 'write', 'admin']),
                      v.description(
                        "The permission level of the contributor. The default value is 'write'.",
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    unregistered_contributor: v.pipe(
                      v.string(),
                      v.description(
                        'The assigned name of the contributor if the contributor has not yet claimed their account.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description('The properties of the contributor entity.'),
                v.metadata({ readOnly: false }),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            links: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    self: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'A link to the the canonical API endpoint for the contributor.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description('URLs to alternative representations of the contributor entity.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            relationships: v.pipe(
              v.object({
                node: v.pipe(
                  v.string(),
                  v.description(
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                user: v.pipe(
                  v.string(),
                  v.description(
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  ),
                  v.metadata({ readOnly: false }),
                ),
              }),
              v.description(
                'URLs to other entities or entity collections that have a relationship to the contributor entity.',
              ),
              v.metadata({ readOnly: false }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type identifier of the contributor entity (`contributors`).'),
              v.metadata({ readOnly: true }),
            ),
          }),
          v.metadata({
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
      ),
    },
  },
  required: true,
}
export const NodesCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            attributes: v.pipe(
              v.object({
                category: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The category of the node, as selected by project contributors.'),
                  v.metadata({ readOnly: false }),
                ),
                collection: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                current_user_can_comment: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                current_user_permissions: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                date_created: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the node was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                date_modified: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The description of the node.'),
                    v.metadata({ readOnly: false }),
                  ),
                ),
                fork: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Whether or not this node represents a fork of another node.'),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                forked_date: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                node_license: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                ),
                preprint: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                public: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                ),
                registration: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                tags: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A list of strings that describe this node, as entered by project contributors.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                ),
                template_from: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The unique ID of the node from which this node was templated, if this node was created from a template.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the node.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
              v.description('The properties of the node entity.'),
              v.metadata({ readOnly: false }),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description('The unique identifier of the node entity.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            links: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    html: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description("A link to the node's page on the OSF."),
                      v.metadata({ readOnly: true }),
                    ),
                    self: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description('A link to the canonical API endpoint of this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description('URLs to alternative representations of the node entity.'),
                v.metadata({ readOnly: true }),
              ),
            ),
            relationships: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    affiliated_institutions: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of institutions this node is affiliated with.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    children: v.pipe(
                      v.string(),
                      v.description("A link to the list of this node's children (components)."),
                      v.metadata({ readOnly: true }),
                    ),
                    citation: v.pipe(
                      v.string(),
                      v.description('A link to the citation details of this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    comments: v.pipe(
                      v.string(),
                      v.description('A link to the list of comments on this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    contributors: v.pipe(
                      v.string(),
                      v.description('A link to the list of contributors on this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    draft_registrations: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    files: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of storage providers that have been enabled on this node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    forked_from: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the node which this node was forked from, if this node is a fork.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    forks: v.pipe(
                      v.string(),
                      v.description('A link to the list of nodes that are forks of this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    identifiers: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    license: v.pipe(
                      v.string(),
                      v.description('A link to the license that has been applied to this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    linked_nodes: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of nodes that are linked to the current node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    logs: v.pipe(
                      v.string(),
                      v.description('A link to the list of log actions pertaining to this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                    node_links: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    parent: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    preprints: v.pipe(
                      v.string(),
                      v.description('A link to the list of preprints that this node relates to.'),
                      v.metadata({ readOnly: true }),
                    ),
                    registrations: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of registrations that have been created from this node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    root: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    template_node: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the node that the current node was templated from, if the current node was created from a template.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    view_only_links: v.pipe(
                      v.string(),
                      v.description(
                        'A link to the list of view only links that have been created for this node.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    wikis: v.pipe(
                      v.string(),
                      v.description('A link to the list of wiki pages for this node.'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description(
                  'URLs to other entities or entity collections that have a relationship to the node entity.',
                ),
                v.metadata({ readOnly: false }),
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type identifier of the node entity (`nodes`).'),
              v.metadata({ readOnly: false }),
            ),
          }),
          v.metadata({
            examples: [
              {
                data: {
                  attributes: { category: 'software', title: 'An Excellent Project Title' },
                  type: 'nodes',
                },
              },
            ],
          }),
        ),
      ),
    },
  },
  required: true,
}
export const NodesDraftRegistrationsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            attributes: v.pipe(
              v.partial(
                v.object({
                  category: v.pipe(
                    v.string(),
                    v.description('The category of the Draft Registration.'),
                    v.metadata({ readOnly: false }),
                  ),
                  current_user_permissions: v.pipe(
                    v.array(v.string()),
                    v.description('The current users permission level for the Draft Registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  datetime_initiated: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  datetime_updated: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('The description of the Draft Registration.'),
                    v.metadata({ readOnly: false }),
                  ),
                  has_project: v.pipe(
                    v.boolean(),
                    v.description(
                      'This indicates whether a Draft Registration was branched from a project.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  node_license: v.partial(
                    v.object({
                      copyright_holders: v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.description('A copyright holders for the license.'),
                            v.metadata({ readOnly: true }),
                          ),
                        ),
                        v.description('A list of names of copyright holders for the license.'),
                        v.metadata({ readOnly: false }),
                      ),
                      year: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The year the copyright was made.'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                  ),
                  registration_metadata: v.pipe(
                    v.object({}),
                    v.description('This is a legacy format for `registration_responses`.'),
                    v.metadata({ readOnly: false }),
                  ),
                  registration_responses: v.pipe(
                    v.object({}),
                    v.description(
                      'A dictionary of question IDs and responses from the registration schema.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  tags: v.pipe(
                    v.array(v.string()),
                    v.description('The searchable tags of the Draft Registration.'),
                    v.metadata({ readOnly: false }),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description('The title of the Draft Registration.'),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description('The properties of the Draft Registration entity.'),
              v.metadata({ readOnly: false }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the draft registration entity.'),
              v.metadata({ readOnly: true }),
            ),
            links: v.pipe(
              v.object({
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the draft registration's page on the OSF."),
                  v.metadata({ readOnly: true }),
                ),
              }),
              v.description(
                'URLs to alternative representations of the draft registration entity.',
              ),
              v.metadata({ readOnly: true }),
            ),
            relationships: v.pipe(
              v.partial(
                v.object({
                  branched_from: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the node that this draft registration was created from.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  initiator: v.pipe(
                    v.string(),
                    v.description('A link to the user who initiated the draft registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  registration_schema: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the detailed registration schema that this draft conforms to.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              ),
              v.metadata({ readOnly: true }),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The type identifier of the draft registration entity (`draft_registrations`).',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
          v.metadata({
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
      ),
    },
  },
  required: true,
}
export const RegistrationsPartialUpdateBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.object({
            attributes: v.pipe(
              v.partial(
                v.object({
                  category: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('The category of the registered node.'),
                    v.metadata({ readOnly: true }),
                  ),
                  collection: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  current_user_can_comment: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  current_user_permissions: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_registered: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which this registration was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_withdrawn: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('The description of the registered node.'),
                    v.metadata({ readOnly: true }),
                  ),
                  embargo_end_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  fork: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this registration represents a fork of another node.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  node_license: v.pipe(
                    v.string(),
                    v.description(
                      'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  pending_embargo_approval: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  pending_registration_approval: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the registration is pending approval from project administrators.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  pending_withdrawal: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the registration is pending approval for withdrawal from project administrators.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  preprint: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  public: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the registration is publicly visible.'),
                    v.metadata({ readOnly: false }),
                  ),
                  registered_meta: v.pipe(
                    v.string(),
                    v.description(
                      'A dictionary with supplemental registration questions and responses.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  registration: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  registration_supplement: v.pipe(
                    v.string(),
                    v.description(
                      'The title of the registration schema this registration conforms to.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  tags: v.pipe(
                    v.array(v.string()),
                    v.description('A list of strings that describe the registered node.'),
                    v.metadata({ readOnly: true }),
                  ),
                  template_from: v.pipe(
                    v.string(),
                    v.description(
                      'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description('The title of the registered node.'),
                    v.metadata({ readOnly: true }),
                  ),
                  withdrawal_justification: v.pipe(
                    v.string(),
                    v.description(
                      'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  withdrawn: v.pipe(
                    v.boolean(),
                    v.description('Whether or not this registration has been withdrawn.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('The properties of the registration entity.'),
              v.metadata({ readOnly: true }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the registration.'),
              v.metadata({ readOnly: true }),
            ),
            links: v.pipe(
              v.partial(
                v.object({
                  html: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description("A link to the registration's page on the OSF."),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the canonical API endpoint of this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the registrations entity.'),
              v.metadata({ readOnly: true }),
            ),
            relationships: v.pipe(
              v.partial(
                v.object({
                  affiliated_institutions: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of institutions this registration is affiliated with.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  children: v.pipe(
                    v.string(),
                    v.description(
                      "A link to the list of the registered node's children (components).",
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  citation: v.pipe(
                    v.string(),
                    v.description('A link to the citation details of this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  comments: v.pipe(
                    v.string(),
                    v.description('A link to the list of comments on this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  contributors: v.pipe(
                    v.string(),
                    v.description('A link to the list of contributors on this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  files: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of storage providers that have been enabled on this registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  forks: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of nodes that are forks of this registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  identifiers: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  linked_nodes: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of nodes that are linked to this registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  logs: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of log actions pertaining to this registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  node_links: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  parent: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  registered_by: v.pipe(
                    v.string(),
                    v.description('A link to the user that initiated this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  registered_from: v.pipe(
                    v.string(),
                    v.description('A link to the node that this registration was registered from.'),
                    v.metadata({ readOnly: true }),
                  ),
                  registration_schema: v.pipe(
                    v.string(),
                    v.description('A link to the metaschema that this registration conforms to.'),
                    v.metadata({ readOnly: true }),
                  ),
                  root: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  view_only_links: v.pipe(
                    v.string(),
                    v.description(
                      'A link to the list of view only links that have been created for this registration.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  wikis: v.pipe(
                    v.string(),
                    v.description('A link to the list of wiki pages for this registration.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              ),
              v.metadata({ readOnly: true }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type identifier of the registration entity (`registrations`).'),
              v.metadata({ readOnly: true }),
            ),
          }),
          v.metadata({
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
      ),
    },
  },
  required: true,
}
export const SchemaResponsePpostBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
  required: true,
}
