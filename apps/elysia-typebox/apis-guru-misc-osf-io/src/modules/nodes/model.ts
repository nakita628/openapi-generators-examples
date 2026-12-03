import { t, type UnwrapSchema } from 'elysia'

export const NodesModel = {
  nodes_createBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.UnionEnum(
            [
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
            ],
            {
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
              default: undefined,
            },
          ),
          collection: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          current_user_can_comment: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            }),
          ),
          date_created: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          date_modified: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({ description: 'The description of the node.', readOnly: false }),
          ),
          fork: t.ReadonlyOptional(
            t.Boolean({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            }),
          ),
          forked_date: t.ReadonlyOptional(
            t.Date({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.String({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
            }),
          ),
          preprint: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              readOnly: true,
            }),
          ),
          public: t.Optional(
            t.Boolean({
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            }),
          ),
          registration: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            }),
          ),
          template_from: t.Optional(
            t.String({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            }),
          ),
          title: t.String({ description: 'The title of the node.', readOnly: false }),
        },
        { title: 'Attributes', description: 'The properties of the node entity.', readOnly: false },
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The unique identifier of the node entity.', readOnly: true }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({ description: "A link to the node's page on the OSF.", readOnly: true }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the canonical API endpoint of this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the node entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            affiliated_institutions: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of institutions this node is affiliated with.',
                readOnly: true,
              }),
            ),
            children: t.ReadonlyOptional(
              t.String({
                description: "A link to the list of this node's children (components).",
                readOnly: true,
              }),
            ),
            citation: t.ReadonlyOptional(
              t.String({
                description: 'A link to the citation details of this node.',
                readOnly: true,
              }),
            ),
            comments: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of comments on this node.',
                readOnly: true,
              }),
            ),
            contributors: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of contributors on this node.',
                readOnly: true,
              }),
            ),
            draft_registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                readOnly: true,
              }),
            ),
            files: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of storage providers that have been enabled on this node.',
                readOnly: true,
              }),
            ),
            forked_from: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node which this node was forked from, if this node is a fork.',
                readOnly: true,
              }),
            ),
            forks: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are forks of this node.',
                readOnly: true,
              }),
            ),
            identifiers: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            license: t.ReadonlyOptional(
              t.String({
                description: 'A link to the license that has been applied to this node.',
                readOnly: true,
              }),
            ),
            linked_nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are linked to the current node.',
                readOnly: true,
              }),
            ),
            logs: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of log actions pertaining to this node.',
                readOnly: true,
              }),
            ),
            node_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                readOnly: true,
              }),
            ),
            preprints: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of preprints that this node relates to.',
                readOnly: true,
              }),
            ),
            registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been created from this node.',
                readOnly: true,
              }),
            ),
            root: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                readOnly: true,
              }),
            ),
            template_node: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                readOnly: true,
              }),
            ),
            view_only_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of view only links that have been created for this node.',
                readOnly: true,
              }),
            ),
            wikis: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of wiki pages for this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.String({
        description: 'The type identifier of the node entity (`nodes`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: { category: 'software', title: 'An Excellent Project Title' },
          type: 'nodes',
        },
      },
      title: 'Node',
    },
  ),
  nodes_readParams: t.Object({ node_id: t.String() }),
  nodes_deleteParams: t.Object({ node_id: t.String() }),
  nodes_partial_updateParams: t.Object({ node_id: t.String() }),
  nodes_partial_updateBody: t.Object(
    {},
    {
      example: {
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
    },
  ),
  nodes_addons_listParams: t.Object({ node_id: t.String() }),
  nodes_addon_readParams: t.Object({ node_id: t.String(), provider: t.String() }),
  nodes_node_addon_updateParams: t.Object({ node_id: t.String(), provider: t.String() }),
  nodes_node_addon_updateBody: t.Object(
    {},
    {
      example: {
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
    },
  ),
  nodes_addons_folders_listParams: t.Object({ node_id: t.String(), provider: t.String() }),
  nodes_children_listParams: t.Object({ node_id: t.String() }),
  nodes_children_createParams: t.Object({ node_id: t.String() }),
  nodes_children_createBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.UnionEnum(
            [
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
            ],
            {
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
              default: undefined,
            },
          ),
          collection: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          current_user_can_comment: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            }),
          ),
          date_created: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          date_modified: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({ description: 'The description of the node.', readOnly: false }),
          ),
          fork: t.ReadonlyOptional(
            t.Boolean({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            }),
          ),
          forked_date: t.ReadonlyOptional(
            t.Date({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.String({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
            }),
          ),
          preprint: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              readOnly: true,
            }),
          ),
          public: t.Optional(
            t.Boolean({
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            }),
          ),
          registration: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            }),
          ),
          template_from: t.Optional(
            t.String({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            }),
          ),
          title: t.String({ description: 'The title of the node.', readOnly: false }),
        },
        { title: 'Attributes', description: 'The properties of the node entity.', readOnly: false },
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The unique identifier of the node entity.', readOnly: true }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({ description: "A link to the node's page on the OSF.", readOnly: true }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the canonical API endpoint of this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the node entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            affiliated_institutions: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of institutions this node is affiliated with.',
                readOnly: true,
              }),
            ),
            children: t.ReadonlyOptional(
              t.String({
                description: "A link to the list of this node's children (components).",
                readOnly: true,
              }),
            ),
            citation: t.ReadonlyOptional(
              t.String({
                description: 'A link to the citation details of this node.',
                readOnly: true,
              }),
            ),
            comments: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of comments on this node.',
                readOnly: true,
              }),
            ),
            contributors: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of contributors on this node.',
                readOnly: true,
              }),
            ),
            draft_registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                readOnly: true,
              }),
            ),
            files: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of storage providers that have been enabled on this node.',
                readOnly: true,
              }),
            ),
            forked_from: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node which this node was forked from, if this node is a fork.',
                readOnly: true,
              }),
            ),
            forks: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are forks of this node.',
                readOnly: true,
              }),
            ),
            identifiers: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            license: t.ReadonlyOptional(
              t.String({
                description: 'A link to the license that has been applied to this node.',
                readOnly: true,
              }),
            ),
            linked_nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are linked to the current node.',
                readOnly: true,
              }),
            ),
            logs: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of log actions pertaining to this node.',
                readOnly: true,
              }),
            ),
            node_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                readOnly: true,
              }),
            ),
            preprints: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of preprints that this node relates to.',
                readOnly: true,
              }),
            ),
            registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been created from this node.',
                readOnly: true,
              }),
            ),
            root: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                readOnly: true,
              }),
            ),
            template_node: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                readOnly: true,
              }),
            ),
            view_only_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of view only links that have been created for this node.',
                readOnly: true,
              }),
            ),
            wikis: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of wiki pages for this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.String({
        description: 'The type identifier of the node entity (`nodes`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: { category: 'software', title: 'An Excellent Project Title' },
          type: 'nodes',
        },
      },
      title: 'Node',
    },
  ),
  nodes_citation_listParams: t.Object({ node_id: t.String() }),
  nodes_citation_readParams: t.Object({ style_id: t.String(), node_id: t.String() }),
  nodes_comments_listParams: t.Object({ node_id: t.String() }),
  nodes_comment_createParams: t.Object({ node_id: t.String() }),
  nodes_comment_createBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            can_edit: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the current user has permission to edit this comment',
                readOnly: true,
              }),
            ),
            content: t.Optional(
              t.String({ description: 'The content of the comment.', readOnly: false }),
            ),
            date_created: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the comment was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            deleted: t.ReadonlyOptional(
              t.Boolean({ description: 'Whether or not the comment is deleted.', readOnly: true }),
            ),
            has_children: t.ReadonlyOptional(
              t.Boolean({ description: 'Whether or not the comment has replies.', readOnly: true }),
            ),
            has_report: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the comment the current user reported this as spam.',
                readOnly: true,
              }),
            ),
            is_abuse: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the comment is flagged or confirmed spam.',
                readOnly: true,
              }),
            ),
            is_ham: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not an admin checked the legitimacy of this comment.',
                readOnly: true,
              }),
            ),
            modified: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not the comment has been edited.',
                readOnly: true,
              }),
            ),
            page: t.ReadonlyOptional(
              t.String({
                description:
                  'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the comment entity.',
            readOnly: false,
          },
        ),
      ),
      id: t.Readonly(
        t.String({ description: 'The identifier of the comment entity.', readOnly: true }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the detail page for the comment.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the comment entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            node: t.ReadonlyOptional(
              t.String({
                description: 'A relationship to the node the comment is on.',
                readOnly: true,
              }),
            ),
            replies: t.ReadonlyOptional(
              t.String({
                description: 'A relationship to the replies to the comment.',
                readOnly: true,
              }),
            ),
            reports: t.ReadonlyOptional(
              t.String({
                description: 'A relationship to the reports connected to the comment.',
                readOnly: true,
              }),
            ),
            target: t.ReadonlyOptional(
              t.String({
                description: 'A relationship to the target of the comment.',
                readOnly: true,
              }),
            ),
            user: t.ReadonlyOptional(
              t.String({
                description: 'A relationship to the user who created the comment.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the comment entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.ReadonlyOptional(
        t.String({
          description: 'The type identifier of the comment entity (`comments`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: { content: 'comment content' },
          relationships: { target: { data: { id: '{target_id}', type: '{target_type}' } } },
          type: 'comments',
        },
      },
      title: 'Comment',
    },
  ),
  nodes_contributors_listParams: t.Object({ node_id: t.String() }),
  nodes_contributors_createParams: t.Object({ node_id: t.String() }),
  nodes_contributors_createBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            bibliographic: t.Optional(
              t.Boolean({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              }),
            ),
            index: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
                readOnly: false,
              }),
            ),
            permission: t.Optional(
              t.UnionEnum(['read', 'write', 'admin'], {
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
                default: undefined,
              }),
            ),
            unregistered_contributor: t.ReadonlyOptional(
              t.String({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the contributor entity.',
            readOnly: false,
          },
        ),
      ),
      id: t.ReadonlyOptional(
        t.String({
          description:
            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
          readOnly: true,
        }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Object(
        {
          node: t.Readonly(
            t.String({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            }),
          ),
          user: t.String({
            description:
              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
            readOnly: false,
          }),
        },
        {
          title: 'Relationships',
          description:
            'URLs to other entities or entity collections that have a relationship to the contributor entity.',
          readOnly: false,
        },
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the contributor entity (`contributors`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: {},
          relationships: { user: { data: { id: 'guid0', type: 'users' } } },
          type: 'contributors',
        },
      },
      title: 'Contributor',
    },
  ),
  nodes_contributors_readParams: t.Object({ node_id: t.String(), user_id: t.String() }),
  nodes_contributors_deleteParams: t.Object({ node_id: t.String(), user_id: t.String() }),
  nodes_contributors_partial_updateParams: t.Object({ node_id: t.String(), user_id: t.String() }),
  nodes_contributors_partial_updateBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            bibliographic: t.Optional(
              t.Boolean({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              }),
            ),
            index: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
                readOnly: false,
              }),
            ),
            permission: t.Optional(
              t.UnionEnum(['read', 'write', 'admin'], {
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
                default: undefined,
              }),
            ),
            unregistered_contributor: t.ReadonlyOptional(
              t.String({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the contributor entity.',
            readOnly: false,
          },
        ),
      ),
      id: t.ReadonlyOptional(
        t.String({
          description:
            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
          readOnly: true,
        }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Object(
        {
          node: t.Readonly(
            t.String({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            }),
          ),
          user: t.String({
            description:
              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
            readOnly: false,
          }),
        },
        {
          title: 'Relationships',
          description:
            'URLs to other entities or entity collections that have a relationship to the contributor entity.',
          readOnly: false,
        },
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the contributor entity (`contributors`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: {},
          relationships: { user: { data: { id: 'guid0', type: 'users' } } },
          type: 'contributors',
        },
      },
      title: 'Contributor',
    },
  ),
  nodes_draft_registrations_listParams: t.Object({ node_id: t.String() }),
  nodes_draft_registrations_createParams: t.Object({ node_id: t.String() }),
  nodes_draft_registrations_createBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.Optional(
            t.String({ description: 'The category of the Draft Registration.', readOnly: false }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description: 'The current users permission level for the Draft Registration.',
              readOnly: true,
            }),
          ),
          datetime_initiated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          datetime_updated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({
              description: 'The description of the Draft Registration.',
              readOnly: false,
            }),
          ),
          has_project: t.ReadonlyOptional(
            t.Boolean({
              description:
                'This indicates whether a Draft Registration was branched from a project.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.Object(
              {
                copyright_holders: t.Optional(
                  t.Array(
                    t.String({
                      description: 'A copyright holders for the license.',
                      readOnly: true,
                    }),
                    {
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    },
                  ),
                ),
                year: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The year the copyright was made.',
                    readOnly: false,
                  }),
                ),
              },
              { title: 'Node License' },
            ),
          ),
          registration_metadata: t.Optional(
            t.Object(
              {},
              {
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              },
            ),
          ),
          registration_responses: t.Optional(
            t.Object(
              {},
              {
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              },
            ),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description: 'The searchable tags of the Draft Registration.',
              readOnly: false,
            }),
          ),
          title: t.Optional(
            t.String({ description: 'The title of the Draft Registration.', readOnly: false }),
          ),
        },
        {
          title: 'Attributes',
          description: 'The properties of the Draft Registration entity.',
          readOnly: false,
        },
      ),
      id: t.Readonly(
        t.String({
          description: 'The unique identifier of the draft registration entity.',
          readOnly: true,
        }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.Readonly(
              t.String({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            branched_from: t.ReadonlyOptional(
              t.String({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              }),
            ),
            initiator: t.ReadonlyOptional(
              t.String({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              }),
            ),
            registration_schema: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description:
            'The type identifier of the draft registration entity (`draft_registrations`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          relationships: {
            registration_schema: {
              data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
            },
          },
          type: 'draft_registrations',
        },
      },
      title: 'Draft Registration',
    },
  ),
  nodes_draft_registrations_readParams: t.Object({ node_id: t.String(), draft_id: t.String() }),
  nodes_draft_registrations_deleteParams: t.Object({ node_id: t.String(), draft_id: t.String() }),
  nodes_draft_registrations_partial_updateParams: t.Object({
    node_id: t.String(),
    draft_id: t.String(),
  }),
  nodes_draft_registrations_partial_updateBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.Optional(
            t.String({ description: 'The category of the Draft Registration.', readOnly: false }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description: 'The current users permission level for the Draft Registration.',
              readOnly: true,
            }),
          ),
          datetime_initiated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          datetime_updated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({
              description: 'The description of the Draft Registration.',
              readOnly: false,
            }),
          ),
          has_project: t.ReadonlyOptional(
            t.Boolean({
              description:
                'This indicates whether a Draft Registration was branched from a project.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.Object(
              {
                copyright_holders: t.Optional(
                  t.Array(
                    t.String({
                      description: 'A copyright holders for the license.',
                      readOnly: true,
                    }),
                    {
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    },
                  ),
                ),
                year: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The year the copyright was made.',
                    readOnly: false,
                  }),
                ),
              },
              { title: 'Node License' },
            ),
          ),
          registration_metadata: t.Optional(
            t.Object(
              {},
              {
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              },
            ),
          ),
          registration_responses: t.Optional(
            t.Object(
              {},
              {
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              },
            ),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description: 'The searchable tags of the Draft Registration.',
              readOnly: false,
            }),
          ),
          title: t.Optional(
            t.String({ description: 'The title of the Draft Registration.', readOnly: false }),
          ),
        },
        {
          title: 'Attributes',
          description: 'The properties of the Draft Registration entity.',
          readOnly: false,
        },
      ),
      id: t.Readonly(
        t.String({
          description: 'The unique identifier of the draft registration entity.',
          readOnly: true,
        }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.Readonly(
              t.String({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            branched_from: t.ReadonlyOptional(
              t.String({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              }),
            ),
            initiator: t.ReadonlyOptional(
              t.String({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              }),
            ),
            registration_schema: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description:
            'The type identifier of the draft registration entity (`draft_registrations`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          relationships: {
            registration_schema: {
              data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
            },
          },
          type: 'draft_registrations',
        },
      },
      title: 'Draft Registration',
    },
  ),
  nodes_providers_listParams: t.Object({ node_id: t.String() }),
  nodes_providers_readParams: t.Object({ node_id: t.String(), provider: t.String() }),
  nodes_files_listParams: t.Object({ node_id: t.String(), provider: t.String() }),
  nodes_files_readParams: t.Object({ node_id: t.String(), provider: t.String(), path: t.String() }),
  nodes_forks_listParams: t.Object({ node_id: t.String() }),
  nodes_forks_createParams: t.Object({ node_id: t.String() }),
  nodes_forks_createBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.UnionEnum(
            [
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
            ],
            {
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
              default: undefined,
            },
          ),
          collection: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          current_user_can_comment: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
              readOnly: true,
            }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
              readOnly: true,
            }),
          ),
          date_created: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          date_modified: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({ description: 'The description of the node.', readOnly: false }),
          ),
          fork: t.ReadonlyOptional(
            t.Boolean({
              description: 'Whether or not this node represents a fork of another node.',
              readOnly: true,
            }),
          ),
          forked_date: t.ReadonlyOptional(
            t.Date({
              description:
                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.String({
              description:
                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
              readOnly: false,
            }),
          ),
          preprint: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
              readOnly: true,
            }),
          ),
          public: t.Optional(
            t.Boolean({
              description:
                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
              readOnly: false,
            }),
          ),
          registration: t.ReadonlyOptional(
            t.Boolean({
              description:
                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
              readOnly: true,
            }),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of strings that describe this node, as entered by project contributors.',
              readOnly: false,
            }),
          ),
          template_from: t.Optional(
            t.String({
              description:
                'The unique ID of the node from which this node was templated, if this node was created from a template.',
              readOnly: false,
            }),
          ),
          title: t.String({ description: 'The title of the node.', readOnly: false }),
        },
        { title: 'Attributes', description: 'The properties of the node entity.', readOnly: false },
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The unique identifier of the node entity.', readOnly: true }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({ description: "A link to the node's page on the OSF.", readOnly: true }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the canonical API endpoint of this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the node entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Optional(
        t.Object(
          {
            affiliated_institutions: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of institutions this node is affiliated with.',
                readOnly: true,
              }),
            ),
            children: t.ReadonlyOptional(
              t.String({
                description: "A link to the list of this node's children (components).",
                readOnly: true,
              }),
            ),
            citation: t.ReadonlyOptional(
              t.String({
                description: 'A link to the citation details of this node.',
                readOnly: true,
              }),
            ),
            comments: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of comments on this node.',
                readOnly: true,
              }),
            ),
            contributors: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of contributors on this node.',
                readOnly: true,
              }),
            ),
            draft_registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                readOnly: true,
              }),
            ),
            files: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of storage providers that have been enabled on this node.',
                readOnly: true,
              }),
            ),
            forked_from: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node which this node was forked from, if this node is a fork.',
                readOnly: true,
              }),
            ),
            forks: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are forks of this node.',
                readOnly: true,
              }),
            ),
            identifiers: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            license: t.ReadonlyOptional(
              t.String({
                description: 'A link to the license that has been applied to this node.',
                readOnly: true,
              }),
            ),
            linked_nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are linked to the current node.',
                readOnly: true,
              }),
            ),
            logs: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of log actions pertaining to this node.',
                readOnly: true,
              }),
            ),
            node_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                readOnly: true,
              }),
            ),
            preprints: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of preprints that this node relates to.',
                readOnly: true,
              }),
            ),
            registrations: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of registrations that have been created from this node.',
                readOnly: true,
              }),
            ),
            root: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                readOnly: true,
              }),
            ),
            template_node: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                readOnly: true,
              }),
            ),
            view_only_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of view only links that have been created for this node.',
                readOnly: true,
              }),
            ),
            wikis: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of wiki pages for this node.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the node entity.',
            readOnly: false,
          },
        ),
      ),
      type: t.String({
        description: 'The type identifier of the node entity (`nodes`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: { category: 'software', title: 'An Excellent Project Title' },
          type: 'nodes',
        },
      },
      title: 'Node',
    },
  ),
  nodes_identifiers_listParams: t.Object({ node_id: t.String() }),
  nodes_institutions_listParams: t.Object({ node_id: t.String() }),
  nodes_linked_nodes_listParams: t.Object({ node_id: t.String() }),
  nodes_logs_listParams: t.Object({ node_id: t.String() }),
  nodes_preprints_listParams: t.Object({ node_id: t.String() }),
  nodes_registrations_listParams: t.Object({ node_id: t.String() }),
  nodes_view_only_links_listParams: t.Object({ node_id: t.String() }),
  nodes_view_only_links_readParams: t.Object({ node_id: t.String(), link_id: t.String() }),
  nodes_wikis_listParams: t.Object({ node_id: t.String() }),
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
