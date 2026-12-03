import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodes: t.procedure
    .input(
      type({
        attributes: type({
          category: type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the node, as selected by project contributors.'),
          'collection?': type('boolean').describe(
            'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which the node was created, as an iso8601 formatted timestamp.'),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the node was last modified, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the node.'),
          'fork?': type('boolean').describe(
            'Whether or not this node represents a fork of another node.',
          ),
          'forked_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the node is publicly visible. This field is only editable by project administrators.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe this node, as entered by project contributors.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which this node was templated, if this node was created from a template.',
          ),
          title: type('string').describe('The title of the node.'),
        }).describe('The properties of the node entity.'),
        'id?': type('string').describe('The unique identifier of the node entity.'),
        'links?': type({
          'html?': type('string.url').describe("A link to the node's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this node.',
          ),
        }).describe('URLs to alternative representations of the node entity.'),
        'relationships?': type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this node is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of this node's children (components).",
          ),
          'citation?': type('string').describe('A link to the citation details of this node.'),
          'comments?': type('string').describe('A link to the list of comments on this node.'),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this node.',
          ),
          'draft_registrations?': type('string').describe(
            'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this node.',
          ),
          'forked_from?': type('string').describe(
            'A link to the node which this node was forked from, if this node is a fork.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this node.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
          ),
          'license?': type('string').describe(
            'A link to the license that has been applied to this node.',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to the current node.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this node.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current node, if the current node is a child node.',
          ),
          'preprints?': type('string').describe(
            'A link to the list of preprints that this node relates to.',
          ),
          'registrations?': type('string').describe(
            'A link to the list of registrations that have been created from this node.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
          ),
          'template_node?': type('string').describe(
            'A link to the node that the current node was templated from, if the current node was created from a template.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this node.',
          ),
          'wikis?': type('string').describe('A link to the list of wiki pages for this node.'),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the node entity.',
        ),
        type: type('string').describe('The type identifier of the node entity (`nodes`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteNodesNodeId: t.procedure.input(type({ node_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchNodesNodeId: t.procedure.input(type({ node_id: 'string', body: type({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdAddons: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdAddonsProvider: t.procedure
    .input(type({ node_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNodesNodeIdAddonsProvider: t.procedure
    .input(type({ node_id: 'string', provider: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdAddonsProviderFolders: t.procedure
    .input(type({ node_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdChildren: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdChildren: t.procedure
    .input(
      type({
        node_id: 'string',
        attributes: type({
          category: type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the node, as selected by project contributors.'),
          'collection?': type('boolean').describe(
            'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which the node was created, as an iso8601 formatted timestamp.'),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the node was last modified, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the node.'),
          'fork?': type('boolean').describe(
            'Whether or not this node represents a fork of another node.',
          ),
          'forked_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the node is publicly visible. This field is only editable by project administrators.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe this node, as entered by project contributors.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which this node was templated, if this node was created from a template.',
          ),
          title: type('string').describe('The title of the node.'),
        }).describe('The properties of the node entity.'),
        'id?': type('string').describe('The unique identifier of the node entity.'),
        'links?': type({
          'html?': type('string.url').describe("A link to the node's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this node.',
          ),
        }).describe('URLs to alternative representations of the node entity.'),
        'relationships?': type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this node is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of this node's children (components).",
          ),
          'citation?': type('string').describe('A link to the citation details of this node.'),
          'comments?': type('string').describe('A link to the list of comments on this node.'),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this node.',
          ),
          'draft_registrations?': type('string').describe(
            'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this node.',
          ),
          'forked_from?': type('string').describe(
            'A link to the node which this node was forked from, if this node is a fork.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this node.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
          ),
          'license?': type('string').describe(
            'A link to the license that has been applied to this node.',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to the current node.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this node.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current node, if the current node is a child node.',
          ),
          'preprints?': type('string').describe(
            'A link to the list of preprints that this node relates to.',
          ),
          'registrations?': type('string').describe(
            'A link to the list of registrations that have been created from this node.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
          ),
          'template_node?': type('string').describe(
            'A link to the node that the current node was templated from, if the current node was created from a template.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this node.',
          ),
          'wikis?': type('string').describe('A link to the list of wiki pages for this node.'),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the node entity.',
        ),
        type: type('string').describe('The type identifier of the node entity (`nodes`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdCitation: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdCitationStyleId: t.procedure
    .input(type({ style_id: 'string', node_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdComments: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdComments: t.procedure
    .input(
      type({
        node_id: 'string',
        'attributes?': type({
          'can_edit?': type('boolean').describe(
            'Whether or not the current user has permission to edit this comment',
          ),
          'content?': type('string').describe('The content of the comment.'),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the comment was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
          ),
          'deleted?': type('boolean').describe('Whether or not the comment is deleted.'),
          'has_children?': type('boolean').describe('Whether or not the comment has replies.'),
          'has_report?': type('boolean').describe(
            'Whether or not the comment the current user reported this as spam.',
          ),
          'is_abuse?': type('boolean').describe(
            'Whether or not the comment is flagged or confirmed spam.',
          ),
          'is_ham?': type('boolean').describe(
            'Whether or not an admin checked the legitimacy of this comment.',
          ),
          'modified?': type('boolean').describe('Whether or not the comment has been edited.'),
          'page?': type('string').describe(
            'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
          ),
        }).describe('The properties of the comment entity.'),
        id: type('string').describe('The identifier of the comment entity.'),
        'links?': type({
          'self?': type('string.url').describe('A link to the detail page for the comment.'),
        }).describe('URLs to alternative representations of the comment entity.'),
        'relationships?': type({
          'node?': type('string.url').describe('A relationship to the node the comment is on.'),
          'replies?': type('string.url').describe('A relationship to the replies to the comment.'),
          'reports?': type('string.url').describe(
            'A relationship to the reports connected to the comment.',
          ),
          'target?': type('string.url').describe('A relationship to the target of the comment.'),
          'user?': type('string.url').describe(
            'A relationship to the user who created the comment.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the comment entity.',
        ),
        'type?': type('string').describe('The type identifier of the comment entity (`comments`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdContributors: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdContributors: t.procedure
    .input(
      type({
        node_id: 'string',
        'attributes?': type({
          'bibliographic?': type('boolean').describe(
            'Whether or not the contributor will be included in citations for the node. The default value is true.',
          ),
          'index?': type('number.integer').describe(
            'The position of this contributor in the list of project contributors and in project citations.',
          ),
          'permission?': type("'read' | 'write' | 'admin'").describe(
            "The permission level of the contributor. The default value is 'write'.",
          ),
          'unregistered_contributor?': type('string').describe(
            'The assigned name of the contributor if the contributor has not yet claimed their account.',
          ),
        }).describe('The properties of the contributor entity.'),
        'id?': type('string').describe(
          'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
        ),
        'links?': type({
          'self?': type('string.url').describe(
            'A link to the the canonical API endpoint for the contributor.',
          ),
        }).describe('URLs to alternative representations of the contributor entity.'),
        relationships: type({
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          user: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        type: type('string').describe(
          'The type identifier of the contributor entity (`contributors`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdContributorsUserId: t.procedure
    .input(type({ node_id: 'string', user_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeIdContributorsUserId: t.procedure
    .input(type({ node_id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNodesNodeIdContributorsUserId: t.procedure
    .input(
      type({
        node_id: 'string',
        user_id: 'string',
        'attributes?': type({
          'bibliographic?': type('boolean').describe(
            'Whether or not the contributor will be included in citations for the node. The default value is true.',
          ),
          'index?': type('number.integer').describe(
            'The position of this contributor in the list of project contributors and in project citations.',
          ),
          'permission?': type("'read' | 'write' | 'admin'").describe(
            "The permission level of the contributor. The default value is 'write'.",
          ),
          'unregistered_contributor?': type('string').describe(
            'The assigned name of the contributor if the contributor has not yet claimed their account.',
          ),
        }).describe('The properties of the contributor entity.'),
        'id?': type('string').describe(
          'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
        ),
        'links?': type({
          'self?': type('string.url').describe(
            'A link to the the canonical API endpoint for the contributor.',
          ),
        }).describe('URLs to alternative representations of the contributor entity.'),
        relationships: type({
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          user: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        type: type('string').describe(
          'The type identifier of the contributor entity (`contributors`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdDraftRegistrations: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdDraftRegistrations: t.procedure
    .input(
      type({
        node_id: 'string',
        attributes: type({
          'category?': type('string').describe('The category of the Draft Registration.'),
          'current_user_permissions?': type('string[]').describe(
            'The current users permission level for the Draft Registration.',
          ),
          'datetime_initiated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
          ),
          'datetime_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the Draft Registration.'),
          'has_project?': type('boolean').describe(
            'This indicates whether a Draft Registration was branched from a project.',
          ),
          'node_license?': type({
            'copyright_holders?': type(
              type('string').describe('A copyright holders for the license.'),
            )
              .array()
              .describe('A list of names of copyright holders for the license.'),
            'year?': type('number.integer').describe('The year the copyright was made.'),
          }),
          'registration_metadata?': type({}).describe(
            'This is a legacy format for `registration_responses`.',
          ),
          'registration_responses?': type({}).describe(
            'A dictionary of question IDs and responses from the registration schema.',
          ),
          'tags?': type('string[]').describe('The searchable tags of the Draft Registration.'),
          'title?': type('string').describe('The title of the Draft Registration.'),
        }).describe('The properties of the Draft Registration entity.'),
        id: type('string').describe('The unique identifier of the draft registration entity.'),
        links: type({
          html: type('string.url').describe("A link to the draft registration's page on the OSF."),
        }).describe('URLs to alternative representations of the draft registration entity.'),
        relationships: type({
          'branched_from?': type('string').describe(
            'A link to the node that this draft registration was created from.',
          ),
          'initiator?': type('string').describe(
            'A link to the user who initiated the draft registration.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the detailed registration schema that this draft conforms to.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the draft registration entity (`draft_registrations`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdDraftRegistrationsDraftId: t.procedure
    .input(type({ node_id: 'string', draft_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeIdDraftRegistrationsDraftId: t.procedure
    .input(type({ node_id: 'string', draft_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNodesNodeIdDraftRegistrationsDraftId: t.procedure
    .input(
      type({
        node_id: 'string',
        draft_id: 'string',
        attributes: type({
          'category?': type('string').describe('The category of the Draft Registration.'),
          'current_user_permissions?': type('string[]').describe(
            'The current users permission level for the Draft Registration.',
          ),
          'datetime_initiated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
          ),
          'datetime_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the Draft Registration.'),
          'has_project?': type('boolean').describe(
            'This indicates whether a Draft Registration was branched from a project.',
          ),
          'node_license?': type({
            'copyright_holders?': type(
              type('string').describe('A copyright holders for the license.'),
            )
              .array()
              .describe('A list of names of copyright holders for the license.'),
            'year?': type('number.integer').describe('The year the copyright was made.'),
          }),
          'registration_metadata?': type({}).describe(
            'This is a legacy format for `registration_responses`.',
          ),
          'registration_responses?': type({}).describe(
            'A dictionary of question IDs and responses from the registration schema.',
          ),
          'tags?': type('string[]').describe('The searchable tags of the Draft Registration.'),
          'title?': type('string').describe('The title of the Draft Registration.'),
        }).describe('The properties of the Draft Registration entity.'),
        id: type('string').describe('The unique identifier of the draft registration entity.'),
        links: type({
          html: type('string.url').describe("A link to the draft registration's page on the OSF."),
        }).describe('URLs to alternative representations of the draft registration entity.'),
        relationships: type({
          'branched_from?': type('string').describe(
            'A link to the node that this draft registration was created from.',
          ),
          'initiator?': type('string').describe(
            'A link to the user who initiated the draft registration.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the detailed registration schema that this draft conforms to.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the draft registration entity (`draft_registrations`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdFiles: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdFilesProvidersProvider: t.procedure
    .input(type({ node_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdFilesProvider: t.procedure
    .input(type({ node_id: 'string', provider: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdFilesProviderPath: t.procedure
    .input(type({ node_id: 'string', provider: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdForks: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdForks: t.procedure
    .input(
      type({
        node_id: 'string',
        attributes: type({
          category: type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the node, as selected by project contributors.'),
          'collection?': type('boolean').describe(
            'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which the node was created, as an iso8601 formatted timestamp.'),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the node was last modified, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the node.'),
          'fork?': type('boolean').describe(
            'Whether or not this node represents a fork of another node.',
          ),
          'forked_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the node is publicly visible. This field is only editable by project administrators.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe this node, as entered by project contributors.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which this node was templated, if this node was created from a template.',
          ),
          title: type('string').describe('The title of the node.'),
        }).describe('The properties of the node entity.'),
        'id?': type('string').describe('The unique identifier of the node entity.'),
        'links?': type({
          'html?': type('string.url').describe("A link to the node's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this node.',
          ),
        }).describe('URLs to alternative representations of the node entity.'),
        'relationships?': type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this node is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of this node's children (components).",
          ),
          'citation?': type('string').describe('A link to the citation details of this node.'),
          'comments?': type('string').describe('A link to the list of comments on this node.'),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this node.',
          ),
          'draft_registrations?': type('string').describe(
            'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this node.',
          ),
          'forked_from?': type('string').describe(
            'A link to the node which this node was forked from, if this node is a fork.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this node.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
          ),
          'license?': type('string').describe(
            'A link to the license that has been applied to this node.',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to the current node.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this node.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current node, if the current node is a child node.',
          ),
          'preprints?': type('string').describe(
            'A link to the list of preprints that this node relates to.',
          ),
          'registrations?': type('string').describe(
            'A link to the list of registrations that have been created from this node.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
          ),
          'template_node?': type('string').describe(
            'A link to the node that the current node was templated from, if the current node was created from a template.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this node.',
          ),
          'wikis?': type('string').describe('A link to the list of wiki pages for this node.'),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the node entity.',
        ),
        type: type('string').describe('The type identifier of the node entity (`nodes`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdIdentifiers: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdInstitutions: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdLinkedNodes: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdLogs: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdPreprints: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdRegistrations: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdViewOnlyLinks: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNodesNodeIdViewOnlyLinksLinkId: t.procedure
    .input(type({ node_id: 'string', link_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdWikis: t.procedure.input(type({ node_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
