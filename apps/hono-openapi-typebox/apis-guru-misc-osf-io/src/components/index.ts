import { resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CollectionsAddMetadataBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {},
            {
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
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {},
            {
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
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {},
            {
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
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              attributes: Type.Optional(
                Type.Object(
                  {
                    bibliographic: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether or not the contributor will be included in citations for the node. The default value is true.',
                        readOnly: false,
                      }),
                    ),
                    index: Type.Optional(
                      Type.Integer({
                        description:
                          'The position of this contributor in the list of project contributors and in project citations.',
                        readOnly: false,
                      }),
                    ),
                    permission: Type.Optional(
                      Type.Union(
                        [Type.Literal('read'), Type.Literal('write'), Type.Literal('admin')],
                        {
                          description:
                            "The permission level of the contributor. The default value is 'write'.",
                          readOnly: false,
                        },
                      ),
                    ),
                    unregistered_contributor: Type.Optional(
                      Type.String({
                        description:
                          'The assigned name of the contributor if the contributor has not yet claimed their account.',
                        readOnly: true,
                      }),
                    ),
                  },
                  { description: 'The properties of the contributor entity.', readOnly: false },
                ),
              ),
              id: Type.Optional(
                Type.String({
                  description:
                    'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                  readOnly: true,
                }),
              ),
              links: Type.Optional(
                Type.Object(
                  {
                    self: Type.Optional(
                      Type.String({
                        description:
                          'A link to the the canonical API endpoint for the contributor.',
                        readOnly: true,
                      }),
                    ),
                  },
                  {
                    description: 'URLs to alternative representations of the contributor entity.',
                    readOnly: true,
                  },
                ),
              ),
              relationships: Type.Object(
                {
                  node: Type.String({
                    description:
                      'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                    readOnly: true,
                  }),
                  user: Type.String({
                    description:
                      "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                    readOnly: false,
                  }),
                },
                {
                  description:
                    'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                  readOnly: false,
                },
              ),
              type: Type.String({
                description: 'The type identifier of the contributor entity (`contributors`).',
                readOnly: true,
              }),
            },
            {
              examples: [
                {
                  data: {
                    attributes: {},
                    relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                    type: 'contributors',
                  },
                },
              ],
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              attributes: Type.Object(
                {
                  category: Type.Union(
                    [
                      Type.Literal('analysis'),
                      Type.Literal('communication'),
                      Type.Literal('data'),
                      Type.Literal('hypothesis'),
                      Type.Literal('instrumentation'),
                      Type.Literal('methods and measures'),
                      Type.Literal('procedure'),
                      Type.Literal('project'),
                      Type.Literal('software'),
                      Type.Literal('other'),
                    ],
                    {
                      description: 'The category of the node, as selected by project contributors.',
                      readOnly: false,
                    },
                  ),
                  collection: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                      readOnly: true,
                    }),
                  ),
                  current_user_can_comment: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                      readOnly: true,
                    }),
                  ),
                  current_user_permissions: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                      readOnly: true,
                    }),
                  ),
                  date_created: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the node was created, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  date_modified: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  description: Type.Optional(
                    Type.String({ description: 'The description of the node.', readOnly: false }),
                  ),
                  fork: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not this node represents a fork of another node.',
                      readOnly: true,
                    }),
                  ),
                  forked_date: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  node_license: Type.Optional(
                    Type.String({
                      description:
                        'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                      readOnly: false,
                    }),
                  ),
                  preprint: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                      readOnly: true,
                    }),
                  ),
                  public: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                      readOnly: false,
                    }),
                  ),
                  registration: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                      readOnly: true,
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'A list of strings that describe this node, as entered by project contributors.',
                      readOnly: false,
                    }),
                  ),
                  template_from: Type.Optional(
                    Type.String({
                      description:
                        'The unique ID of the node from which this node was templated, if this node was created from a template.',
                      readOnly: false,
                    }),
                  ),
                  title: Type.String({ description: 'The title of the node.', readOnly: false }),
                },
                { description: 'The properties of the node entity.', readOnly: false },
              ),
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier of the node entity.',
                  readOnly: true,
                }),
              ),
              links: Type.Optional(
                Type.Object(
                  {
                    html: Type.Optional(
                      Type.String({
                        description: "A link to the node's page on the OSF.",
                        readOnly: true,
                      }),
                    ),
                    self: Type.Optional(
                      Type.String({
                        description: 'A link to the canonical API endpoint of this node.',
                        readOnly: true,
                      }),
                    ),
                  },
                  {
                    description: 'URLs to alternative representations of the node entity.',
                    readOnly: true,
                  },
                ),
              ),
              relationships: Type.Optional(
                Type.Object(
                  {
                    affiliated_institutions: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of institutions this node is affiliated with.',
                        readOnly: true,
                      }),
                    ),
                    children: Type.Optional(
                      Type.String({
                        description: "A link to the list of this node's children (components).",
                        readOnly: true,
                      }),
                    ),
                    citation: Type.Optional(
                      Type.String({
                        description: 'A link to the citation details of this node.',
                        readOnly: true,
                      }),
                    ),
                    comments: Type.Optional(
                      Type.String({
                        description: 'A link to the list of comments on this node.',
                        readOnly: true,
                      }),
                    ),
                    contributors: Type.Optional(
                      Type.String({
                        description: 'A link to the list of contributors on this node.',
                        readOnly: true,
                      }),
                    ),
                    draft_registrations: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                        readOnly: true,
                      }),
                    ),
                    files: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of storage providers that have been enabled on this node.',
                        readOnly: true,
                      }),
                    ),
                    forked_from: Type.Optional(
                      Type.String({
                        description:
                          'A link to the node which this node was forked from, if this node is a fork.',
                        readOnly: true,
                      }),
                    ),
                    forks: Type.Optional(
                      Type.String({
                        description: 'A link to the list of nodes that are forks of this node.',
                        readOnly: true,
                      }),
                    ),
                    identifiers: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                        readOnly: true,
                      }),
                    ),
                    license: Type.Optional(
                      Type.String({
                        description: 'A link to the license that has been applied to this node.',
                        readOnly: true,
                      }),
                    ),
                    linked_nodes: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of nodes that are linked to the current node.',
                        readOnly: true,
                      }),
                    ),
                    logs: Type.Optional(
                      Type.String({
                        description: 'A link to the list of log actions pertaining to this node.',
                        readOnly: true,
                      }),
                    ),
                    node_links: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                        readOnly: true,
                      }),
                    ),
                    parent: Type.Optional(
                      Type.String({
                        description:
                          'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                        readOnly: true,
                      }),
                    ),
                    preprints: Type.Optional(
                      Type.String({
                        description: 'A link to the list of preprints that this node relates to.',
                        readOnly: true,
                      }),
                    ),
                    registrations: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of registrations that have been created from this node.',
                        readOnly: true,
                      }),
                    ),
                    root: Type.Optional(
                      Type.String({
                        description:
                          'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                        readOnly: true,
                      }),
                    ),
                    template_node: Type.Optional(
                      Type.String({
                        description:
                          'A link to the node that the current node was templated from, if the current node was created from a template.',
                        readOnly: true,
                      }),
                    ),
                    view_only_links: Type.Optional(
                      Type.String({
                        description:
                          'A link to the list of view only links that have been created for this node.',
                        readOnly: true,
                      }),
                    ),
                    wikis: Type.Optional(
                      Type.String({
                        description: 'A link to the list of wiki pages for this node.',
                        readOnly: true,
                      }),
                    ),
                  },
                  {
                    description:
                      'URLs to other entities or entity collections that have a relationship to the node entity.',
                    readOnly: false,
                  },
                ),
              ),
              type: Type.String({
                description: 'The type identifier of the node entity (`nodes`).',
                readOnly: false,
              }),
            },
            {
              examples: [
                {
                  data: {
                    attributes: { category: 'software', title: 'An Excellent Project Title' },
                    type: 'nodes',
                  },
                },
              ],
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              attributes: Type.Object(
                {
                  category: Type.Optional(
                    Type.String({
                      description: 'The category of the Draft Registration.',
                      readOnly: false,
                    }),
                  ),
                  current_user_permissions: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'The current users permission level for the Draft Registration.',
                      readOnly: true,
                    }),
                  ),
                  datetime_initiated: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  datetime_updated: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  description: Type.Optional(
                    Type.String({
                      description: 'The description of the Draft Registration.',
                      readOnly: false,
                    }),
                  ),
                  has_project: Type.Optional(
                    Type.Boolean({
                      description:
                        'This indicates whether a Draft Registration was branched from a project.',
                      readOnly: true,
                    }),
                  ),
                  node_license: Type.Optional(
                    Type.Object({
                      copyright_holders: Type.Optional(
                        Type.Array(
                          Type.String({
                            description: 'A copyright holders for the license.',
                            readOnly: true,
                          }),
                          {
                            description: 'A list of names of copyright holders for the license.',
                            readOnly: false,
                          },
                        ),
                      ),
                      year: Type.Optional(
                        Type.Integer({
                          description: 'The year the copyright was made.',
                          readOnly: false,
                        }),
                      ),
                    }),
                  ),
                  registration_metadata: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description: 'This is a legacy format for `registration_responses`.',
                        readOnly: false,
                      },
                    ),
                  ),
                  registration_responses: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'A dictionary of question IDs and responses from the registration schema.',
                        readOnly: false,
                      },
                    ),
                  ),
                  tags: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'The searchable tags of the Draft Registration.',
                      readOnly: false,
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({
                      description: 'The title of the Draft Registration.',
                      readOnly: false,
                    }),
                  ),
                },
                {
                  description: 'The properties of the Draft Registration entity.',
                  readOnly: false,
                },
              ),
              id: Type.String({
                description: 'The unique identifier of the draft registration entity.',
                readOnly: true,
              }),
              links: Type.Object(
                {
                  html: Type.String({
                    description: "A link to the draft registration's page on the OSF.",
                    readOnly: true,
                  }),
                },
                {
                  description:
                    'URLs to alternative representations of the draft registration entity.',
                  readOnly: true,
                },
              ),
              relationships: Type.Object(
                {
                  branched_from: Type.Optional(
                    Type.String({
                      description:
                        'A link to the node that this draft registration was created from.',
                      readOnly: true,
                    }),
                  ),
                  initiator: Type.Optional(
                    Type.String({
                      description: 'A link to the user who initiated the draft registration.',
                      readOnly: true,
                    }),
                  ),
                  registration_schema: Type.Optional(
                    Type.String({
                      description:
                        'A link to the detailed registration schema that this draft conforms to.',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description:
                    'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
                  readOnly: true,
                },
              ),
              type: Type.String({
                description:
                  'The type identifier of the draft registration entity (`draft_registrations`).',
                readOnly: true,
              }),
            },
            {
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
            },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              attributes: Type.Object(
                {
                  category: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('analysis'),
                        Type.Literal('communication'),
                        Type.Literal('data'),
                        Type.Literal('hypothesis'),
                        Type.Literal('instrumentation'),
                        Type.Literal('methods and measures'),
                        Type.Literal('procedure'),
                        Type.Literal('project'),
                        Type.Literal('software'),
                        Type.Literal('other'),
                      ],
                      { description: 'The category of the registered node.', readOnly: true },
                    ),
                  ),
                  collection: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                      readOnly: true,
                    }),
                  ),
                  current_user_can_comment: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                      readOnly: true,
                    }),
                  ),
                  current_user_permissions: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                      readOnly: true,
                    }),
                  ),
                  date_created: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  date_modified: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  date_registered: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which this registration was created, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  date_withdrawn: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  description: Type.Optional(
                    Type.String({
                      description: 'The description of the registered node.',
                      readOnly: true,
                    }),
                  ),
                  embargo_end_date: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                  ),
                  fork: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not this registration represents a fork of another node.',
                      readOnly: true,
                    }),
                  ),
                  node_license: Type.Optional(
                    Type.String({
                      description:
                        'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                      readOnly: true,
                    }),
                  ),
                  pending_embargo_approval: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                      readOnly: true,
                    }),
                  ),
                  pending_registration_approval: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the registration is pending approval from project administrators.',
                      readOnly: true,
                    }),
                  ),
                  pending_withdrawal: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not the registration is pending approval for withdrawal from project administrators.',
                      readOnly: true,
                    }),
                  ),
                  preprint: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                      readOnly: true,
                    }),
                  ),
                  public: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not the registration is publicly visible.',
                      readOnly: false,
                    }),
                  ),
                  registered_meta: Type.Optional(
                    Type.String({
                      description:
                        'A dictionary with supplemental registration questions and responses.',
                      readOnly: true,
                    }),
                  ),
                  registration: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                      readOnly: true,
                    }),
                  ),
                  registration_supplement: Type.Optional(
                    Type.String({
                      description:
                        'The title of the registration schema this registration conforms to.',
                      readOnly: true,
                    }),
                  ),
                  tags: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'A list of strings that describe the registered node.',
                      readOnly: true,
                    }),
                  ),
                  template_from: Type.Optional(
                    Type.String({
                      description:
                        'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                      readOnly: true,
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({
                      description: 'The title of the registered node.',
                      readOnly: true,
                    }),
                  ),
                  withdrawal_justification: Type.Optional(
                    Type.String({
                      description:
                        'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                      readOnly: true,
                    }),
                  ),
                  withdrawn: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not this registration has been withdrawn.',
                      readOnly: true,
                    }),
                  ),
                },
                { description: 'The properties of the registration entity.', readOnly: true },
              ),
              id: Type.String({
                description: 'The unique identifier of the registration.',
                readOnly: true,
              }),
              links: Type.Object(
                {
                  html: Type.Optional(
                    Type.String({
                      description: "A link to the registration's page on the OSF.",
                      readOnly: true,
                    }),
                  ),
                  self: Type.Optional(
                    Type.String({
                      description: 'A link to the canonical API endpoint of this registration.',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description: 'URLs to alternative representations of the registrations entity.',
                  readOnly: true,
                },
              ),
              relationships: Type.Object(
                {
                  affiliated_institutions: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of institutions this registration is affiliated with.',
                      readOnly: true,
                    }),
                  ),
                  children: Type.Optional(
                    Type.String({
                      description:
                        "A link to the list of the registered node's children (components).",
                      readOnly: true,
                    }),
                  ),
                  citation: Type.Optional(
                    Type.String({
                      description: 'A link to the citation details of this registration.',
                      readOnly: true,
                    }),
                  ),
                  comments: Type.Optional(
                    Type.String({
                      description: 'A link to the list of comments on this registration.',
                      readOnly: true,
                    }),
                  ),
                  contributors: Type.Optional(
                    Type.String({
                      description: 'A link to the list of contributors on this registration.',
                      readOnly: true,
                    }),
                  ),
                  files: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of storage providers that have been enabled on this registration.',
                      readOnly: true,
                    }),
                  ),
                  forks: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of nodes that are forks of this registration.',
                      readOnly: true,
                    }),
                  ),
                  identifiers: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                      readOnly: true,
                    }),
                  ),
                  linked_nodes: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of nodes that are linked to this registration.',
                      readOnly: true,
                    }),
                  ),
                  logs: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of log actions pertaining to this registration.',
                      readOnly: true,
                    }),
                  ),
                  node_links: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                      readOnly: true,
                    }),
                  ),
                  parent: Type.Optional(
                    Type.String({
                      description:
                        'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                      readOnly: true,
                    }),
                  ),
                  registered_by: Type.Optional(
                    Type.String({
                      description: 'A link to the user that initiated this registration.',
                      readOnly: true,
                    }),
                  ),
                  registered_from: Type.Optional(
                    Type.String({
                      description: 'A link to the node that this registration was registered from.',
                      readOnly: true,
                    }),
                  ),
                  registration_schema: Type.Optional(
                    Type.String({
                      description: 'A link to the metaschema that this registration conforms to.',
                      readOnly: true,
                    }),
                  ),
                  root: Type.Optional(
                    Type.String({
                      description:
                        'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                      readOnly: true,
                    }),
                  ),
                  view_only_links: Type.Optional(
                    Type.String({
                      description:
                        'A link to the list of view only links that have been created for this registration.',
                      readOnly: true,
                    }),
                  ),
                  wikis: Type.Optional(
                    Type.String({
                      description: 'A link to the list of wiki pages for this registration.',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description:
                    'URLs to other entities or entity collections that have a relationship to the registration entity.',
                  readOnly: true,
                },
              ),
              type: Type.String({
                description: 'The type identifier of the registration entity (`registrations`).',
                readOnly: true,
              }),
            },
            {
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
            },
          ),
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
        toStandardSchemaV1(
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
                    description:
                      'URLs to alternative representations of the Schema Response entity.',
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
      ),
    },
  },
  required: true,
}
