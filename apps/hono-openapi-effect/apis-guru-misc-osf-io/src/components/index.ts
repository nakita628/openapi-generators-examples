import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const CollectionsAddMetadataBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                bibliographic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether or not the contributor will be included in citations for the node. The default value is true.',
                    readOnly: false,
                  }),
                ),
                index: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The position of this contributor in the list of project contributors and in project citations.',
                    readOnly: false,
                  }),
                ),
                permission: Schema.optionalKey(
                  Schema.Literals(['read', 'write', 'admin']).annotate({
                    description:
                      "The permission level of the contributor. The default value is 'write'.",
                    readOnly: false,
                  }),
                ),
                unregistered_contributor: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The assigned name of the contributor if the contributor has not yet claimed their account.',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description: 'The properties of the contributor entity.',
                readOnly: false,
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                readOnly: true,
              }),
            ),
            links: Schema.optionalKey(
              Schema.Struct({
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'A link to the the canonical API endpoint for the contributor.',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description: 'URLs to alternative representations of the contributor entity.',
                readOnly: true,
              }),
            ),
            relationships: Schema.Struct({
              node: Schema.String.annotate({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
              user: Schema.String.annotate({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the contributor entity.',
              readOnly: false,
            }),
            type: Schema.String.annotate({
              description: 'The type identifier of the contributor entity (`contributors`).',
              readOnly: true,
            }),
          }).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            attributes: Schema.Struct({
              category: Schema.Literals([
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
              ]).annotate({
                description: 'The category of the node, as selected by project contributors.',
                readOnly: false,
              }),
              collection: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description of the node.',
                  readOnly: false,
                }),
              ),
              fork: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              forked_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              node_license: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
                }),
              ),
              preprint: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                }),
              ),
              public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                }),
              ),
              registration: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              tags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                }),
              ),
              template_from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                }),
              ),
              title: Schema.String.annotate({
                description: 'The title of the node.',
                readOnly: false,
              }),
            }).annotate({ description: 'The properties of the node entity.', readOnly: false }),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The unique identifier of the node entity.',
                readOnly: true,
              }),
            ),
            links: Schema.optionalKey(
              Schema.Struct({
                html: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: "A link to the node's page on the OSF.",
                    readOnly: true,
                  }),
                ),
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'A link to the canonical API endpoint of this node.',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description: 'URLs to alternative representations of the node entity.',
                readOnly: true,
              }),
            ),
            relationships: Schema.optionalKey(
              Schema.Struct({
                affiliated_institutions: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of institutions this node is affiliated with.',
                    readOnly: true,
                  }),
                ),
                children: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "A link to the list of this node's children (components).",
                    readOnly: true,
                  }),
                ),
                citation: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the citation details of this node.',
                    readOnly: true,
                  }),
                ),
                comments: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of comments on this node.',
                    readOnly: true,
                  }),
                ),
                contributors: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of contributors on this node.',
                    readOnly: true,
                  }),
                ),
                draft_registrations: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                    readOnly: true,
                  }),
                ),
                files: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of storage providers that have been enabled on this node.',
                    readOnly: true,
                  }),
                ),
                forked_from: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the node which this node was forked from, if this node is a fork.',
                    readOnly: true,
                  }),
                ),
                forks: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of nodes that are forks of this node.',
                    readOnly: true,
                  }),
                ),
                identifiers: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                    readOnly: true,
                  }),
                ),
                license: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the license that has been applied to this node.',
                    readOnly: true,
                  }),
                ),
                linked_nodes: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of nodes that are linked to the current node.',
                    readOnly: true,
                  }),
                ),
                logs: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of log actions pertaining to this node.',
                    readOnly: true,
                  }),
                ),
                node_links: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                    readOnly: true,
                  }),
                ),
                parent: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                    readOnly: true,
                  }),
                ),
                preprints: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of preprints that this node relates to.',
                    readOnly: true,
                  }),
                ),
                registrations: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of registrations that have been created from this node.',
                    readOnly: true,
                  }),
                ),
                root: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                    readOnly: true,
                  }),
                ),
                template_node: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the node that the current node was templated from, if the current node was created from a template.',
                    readOnly: true,
                  }),
                ),
                view_only_links: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A link to the list of view only links that have been created for this node.',
                    readOnly: true,
                  }),
                ),
                wikis: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A link to the list of wiki pages for this node.',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description:
                  'URLs to other entities or entity collections that have a relationship to the node entity.',
                readOnly: false,
              }),
            ),
            type: Schema.String.annotate({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
          }).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            attributes: Schema.Struct({
              category: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The category of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              current_user_permissions: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                }),
              ),
              datetime_initiated: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              datetime_updated: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              has_project: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                }),
              ),
              node_license: Schema.optionalKey(
                Schema.Struct({
                  copyright_holders: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'A copyright holders for the license.',
                        readOnly: true,
                      }),
                    ).annotate({
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    }),
                  ),
                  year: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The year the copyright was made.',
                      readOnly: false,
                    }),
                  ),
                }),
              ),
              registration_metadata: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'This is a legacy format for `registration_responses`.',
                  readOnly: false,
                }),
              ),
              registration_responses: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'A dictionary of question IDs and responses from the registration schema.',
                  readOnly: false,
                }),
              ),
              tags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The title of the Draft Registration.',
                  readOnly: false,
                }),
              ),
            }).annotate({
              description: 'The properties of the Draft Registration entity.',
              readOnly: false,
            }),
            id: Schema.String.annotate({
              description: 'The unique identifier of the draft registration entity.',
              readOnly: true,
            }),
            links: Schema.Struct({
              html: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                {
                  description: "A link to the draft registration's page on the OSF.",
                  readOnly: true,
                },
              ),
            }).annotate({
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            }),
            relationships: Schema.Struct({
              branched_from: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                }),
              ),
              initiator: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                }),
              ),
              registration_schema: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            }),
            type: Schema.String.annotate({
              description:
                'The type identifier of the draft registration entity (`draft_registrations`).',
              readOnly: true,
            }),
          }).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            attributes: Schema.Struct({
              category: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description: 'The category of the registered node.',
                  readOnly: true,
                }),
              ),
              collection: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_registered: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_withdrawn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description of the registered node.',
                  readOnly: true,
                }),
              ),
              embargo_end_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              fork: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              node_license: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                }),
              ),
              pending_embargo_approval: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_registration_approval: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_withdrawal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                }),
              ),
              preprint: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                }),
              ),
              public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                }),
              ),
              registered_meta: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                }),
              ),
              registration: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              registration_supplement: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                }),
              ),
              tags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                }),
              ),
              template_from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The title of the registered node.',
                  readOnly: true,
                }),
              ),
              withdrawal_justification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                }),
              ),
              withdrawn: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'The properties of the registration entity.',
              readOnly: true,
            }),
            id: Schema.String.annotate({
              description: 'The unique identifier of the registration.',
              readOnly: true,
            }),
            links: Schema.Struct({
              html: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            }),
            relationships: Schema.Struct({
              affiliated_institutions: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Schema.optionalKey(
                Schema.String.annotate({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                }),
              ),
              comments: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                }),
              ),
              contributors: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                }),
              ),
              files: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                }),
              ),
              forks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                }),
              ),
              identifiers: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              linked_nodes: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                }),
              ),
              logs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                }),
              ),
              node_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                }),
              ),
              registered_by: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                }),
              ),
              registered_from: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                }),
              ),
              registration_schema: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                }),
              ),
              root: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                }),
              ),
              view_only_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                }),
              ),
              wikis: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            }),
            type: Schema.String.annotate({
              description: 'The type identifier of the registration entity (`registrations`).',
              readOnly: true,
            }),
          }).annotate({
            jsonSchemaExamples: [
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            attributes: Schema.Struct({
              date_created: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The date the Schema Response was created',
                  readOnly: false,
                }),
              ),
              date_modified: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                }),
              ),
              date_submitted: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                }),
              ),
              is_original_response: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                }),
              ),
              is_pending_current_user_approval: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                }),
              ),
              reviews_state: Schema.optionalKey(
                Schema.Literals([
                  'initial',
                  'in_progress',
                  'approved',
                  'pending_moderation',
                ]).annotate({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                }),
              ),
              revision_justification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                }),
              ),
              revision_responses: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                }),
              ),
              updated_response_keys: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'The properties of the Schema Response.', readOnly: false }),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The unique identifier of the Schema Response.',
                readOnly: true,
              }),
            ),
            links: Schema.optionalKey(
              Schema.Struct({
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'A link to the detail page for a Schema Response.',
                    readOnly: false,
                  }),
                ),
              }).annotate({
                description: 'URLs to alternative representations of the Schema Response entity.',
                readOnly: false,
              }),
            ),
            relationships: Schema.optionalKey(
              Schema.Struct({
                actions: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description:
                      'A link to the Registration Schema Actions endpoint for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                initiated_by: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description:
                      'A link to the User who initiated the creation of the Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'A link to the Registration for this Schema Response.',
                    readOnly: false,
                  }),
                ),
                registration_schema: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'A link to the Registration Schema for this Schema Response.',
                    readOnly: false,
                  }),
                ),
              }).annotate({
                description:
                  'Links to other entities or entity collections that have a relationship to the file entity.',
                readOnly: false,
              }),
            ),
            type: Schema.String.annotate({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
          }).annotate({
            jsonSchemaExamples: [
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
