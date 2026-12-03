import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CollectionsAddMetadataBodyRequestBody = {
  content: { 'application/json': { schema: type({}) } },
  required: true,
}
export const CollectionsLinkedNodesRelationshipsBodyRequestBody = {
  content: { 'application/json': { schema: type({}) } },
  required: true,
}
export const CollectionsLinkedRegistrationsRelationshipsBodyRequestBody = {
  content: { 'application/json': { schema: type({}) } },
  required: true,
}
export const NodesContributorsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  required: true,
}
export const NodesCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  required: true,
}
export const NodesDraftRegistrationsCreateBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  required: true,
}
export const RegistrationsPartialUpdateBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        attributes: type({
          'category?': type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the registered node.'),
          'collection?': type('boolean').describe(
            'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
          ),
          'date_registered?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was created, as an iso8601 formatted timestamp.',
          ),
          'date_withdrawn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the registered node.'),
          'embargo_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
          ),
          'fork?': type('boolean').describe(
            'Whether or not this registration represents a fork of another node.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
          ),
          'pending_embargo_approval?': type('boolean').describe(
            'Whether or not the embargo associated with this registration is pending approval from project administrators.',
          ),
          'pending_registration_approval?': type('boolean').describe(
            'Whether or not the registration is pending approval from project administrators.',
          ),
          'pending_withdrawal?': type('boolean').describe(
            'Whether or not the registration is pending approval for withdrawal from project administrators.',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the registration is publicly visible.',
          ),
          'registered_meta?': type('string').describe(
            'A dictionary with supplemental registration questions and responses.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
          ),
          'registration_supplement?': type('string').describe(
            'The title of the registration schema this registration conforms to.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe the registered node.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
          ),
          'title?': type('string').describe('The title of the registered node.'),
          'withdrawal_justification?': type('string').describe(
            'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
          ),
          'withdrawn?': type('boolean').describe(
            'Whether or not this registration has been withdrawn.',
          ),
        }).describe('The properties of the registration entity.'),
        id: type('string').describe('The unique identifier of the registration.'),
        links: type({
          'html?': type('string.url').describe("A link to the registration's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this registration.',
          ),
        }).describe('URLs to alternative representations of the registrations entity.'),
        relationships: type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this registration is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of the registered node's children (components).",
          ),
          'citation?': type('string').describe(
            'A link to the citation details of this registration.',
          ),
          'comments?': type('string').describe(
            'A link to the list of comments on this registration.',
          ),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this registration.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this registration.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this registration.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to this registration.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this registration.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
          ),
          'registered_by?': type('string').describe(
            'A link to the user that initiated this registration.',
          ),
          'registered_from?': type('string').describe(
            'A link to the node that this registration was registered from.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the metaschema that this registration conforms to.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this registration.',
          ),
          'wikis?': type('string').describe(
            'A link to the list of wiki pages for this registration.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the registration entity (`registrations`).',
        ),
      }),
    },
  },
  required: true,
}
export const SchemaResponsePpostBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        attributes: type({
          'date_created?': type('number.integer').describe(
            'The date the Schema Response was created',
          ),
          'date_modified?': type('number.integer').describe(
            'The date the Schema Response was most recently changed.',
          ),
          'date_submitted?': type('number.integer').describe(
            'The date the Schema Response was submitted for approval.',
          ),
          'is_original_response?': type('boolean').describe(
            'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
          ),
          'is_pending_current_user_approval?': type('boolean').describe(
            'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
          ),
          'reviews_state?': type(
            "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
          ).describe(
            'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
          ),
          'revision_justification?': type('string').describe(
            'A user provided string representing the reason a new Schema Response was needed.',
          ),
          'revision_responses?': type({}).describe(
            'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
          ),
          'updated_response_keys?': type('unknown[]').describe(
            'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
          ),
        }).describe('The properties of the Schema Response.'),
        'id?': type('string').describe('The unique identifier of the Schema Response.'),
        'links?': type({
          'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
        }).describe('URLs to alternative representations of the Schema Response entity.'),
        'relationships?': type({
          'actions?': type('string.url').describe(
            'A link to the Registration Schema Actions endpoint for this Schema Response.',
          ),
          'initiated_by?': type('string.url').describe(
            'A link to the User who initiated the creation of the Schema Response.',
          ),
          'registration?': type('string.url').describe(
            'A link to the Registration for this Schema Response.',
          ),
          'registration_schema?': type('string.url').describe(
            'A link to the Registration Schema for this Schema Response.',
          ),
        }).describe(
          'Links to other entities or entity collections that have a relationship to the file entity.',
        ),
        type: type('string').describe(
          'The type identifier of the Schema Response (`schema-response`).',
        ),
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
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
})

export const getCollectionsIndexHandler = defineHandler({})

export const postCollectionsIndexHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const getCollectionsCollectionIdIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const deleteCollectionsCollectionIdIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdCollectedMetadataIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const postCollectionsCollectionIdCollectedMetadataIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
})

export const postCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const deleteCollectionsCollectionIdCollectedMetadataCgmIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler =
  defineHandler({
    param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
  })

export const postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler =
  defineHandler({
    param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
    json: { '~standard': type({})['~standard'] },
  })

export const getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', cgm_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdLinkedNodesHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const postCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const deleteCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getCollectionsCollectionIdLinkedPreprintsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdLinkedRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler = defineHandler(
  { param: { '~standard': type({ collection_id: 'string' })['~standard'] } },
)

export const postCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler =
  defineHandler({
    param: { '~standard': type({ collection_id: 'string' })['~standard'] },
    json: { '~standard': type({})['~standard'] },
  })

export const deleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler =
  defineHandler({
    param: { '~standard': type({ collection_id: 'string' })['~standard'] },
    json: { '~standard': type({})['~standard'] },
  })

export const getCommentsCommentIdIndexHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
})

export const putCommentsCommentIdIndexHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const deleteCommentsCommentIdIndexHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
})

export const getDraftRegistrationsIndexHandler = defineHandler({})

export const postDraftRegistrationsIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
})

export const deleteDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
})

export const patchDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getDraftRegistrationsDraftIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
})

export const postDraftRegistrationsDraftIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getDraftRegistrationsDraftIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string', user_id: 'string' })['~standard'] },
})

export const getDraftRegistrationsDraftIdInstitutionsIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
})

export const getDraftRegistrationsDraftIdSubjectsIndexHandler = defineHandler({
  param: { '~standard': type({ draft_id: 'string' })['~standard'] },
})

export const getFilesFileIdIndexHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const patchFilesFileIdIndexHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getFilesFileIdVersionsIndexHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdVersionsVersionIdIndexHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', version_id: 'string' })['~standard'] },
})

export const getInstitutionsIndexHandler = defineHandler({})

export const getInstitutionsInstitutionIdIndexHandler = defineHandler({
  param: { '~standard': type({ institution_id: 'string' })['~standard'] },
})

export const getInstitutionsInstitutionIdNodesIndexHandler = defineHandler({
  param: { '~standard': type({ institution_id: 'string' })['~standard'] },
})

export const getInstitutionsInstitutionIdRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ institution_id: 'string' })['~standard'] },
})

export const getInstitutionsInstitutionIdUsersIndexHandler = defineHandler({
  param: { '~standard': type({ institution_id: 'string' })['~standard'] },
})

export const getLicenseLicenseIdIndexHandler = defineHandler({
  param: { '~standard': type({ license_id: 'string' })['~standard'] },
})

export const getLicensesIndexHandler = defineHandler({})

export const getLogsLogIdIndexHandler = defineHandler({
  param: { '~standard': type({ log_id: 'string' })['~standard'] },
})

export const getNodesIndexHandler = defineHandler({})

export const postNodesIndexHandler = defineHandler({
  json: {
    '~standard': type({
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
        'self?': type('string.url').describe('A link to the canonical API endpoint of this node.'),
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
    })['~standard'],
  },
})

export const getNodesNodeIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const deleteNodesNodeIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const patchNodesNodeIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getNodesNodeIdAddonsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdAddonsProviderIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', provider: 'string' })['~standard'] },
})

export const patchNodesNodeIdAddonsProviderIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', provider: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getNodesNodeIdAddonsProviderFoldersIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', provider: 'string' })['~standard'] },
})

export const getNodesNodeIdChildrenIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const postNodesNodeIdChildrenIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
        'self?': type('string.url').describe('A link to the canonical API endpoint of this node.'),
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
    })['~standard'],
  },
})

export const getNodesNodeIdCitationIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdCitationStyleIdIndexHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string', node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdCommentsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const postNodesNodeIdCommentsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'attributes?': type({
        'can_edit?': type('boolean').describe(
          'Whether or not the current user has permission to edit this comment',
        ),
        'content?': type('string').describe('The content of the comment.'),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the comment was created, as an iso8601 formatted timestamp.'),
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
        'user?': type('string.url').describe('A relationship to the user who created the comment.'),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the comment entity.',
      ),
      'type?': type('string').describe('The type identifier of the comment entity (`comments`).'),
    })['~standard'],
  },
})

export const getNodesNodeIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const postNodesNodeIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', user_id: 'string' })['~standard'] },
})

export const deleteNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', user_id: 'string' })['~standard'] },
})

export const patchNodesNodeIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', user_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getNodesNodeIdDraftRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const postNodesNodeIdDraftRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', draft_id: 'string' })['~standard'] },
})

export const deleteNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', draft_id: 'string' })['~standard'] },
})

export const patchNodesNodeIdDraftRegistrationsDraftIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', draft_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getNodesNodeIdFilesIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdFilesProvidersProviderIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', provider: 'string' })['~standard'] },
})

export const getNodesNodeIdFilesProviderIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', provider: 'string' })['~standard'] },
})

export const getNodesNodeIdFilesProviderPathIndexHandler = defineHandler({
  param: {
    '~standard': type({ node_id: 'string', provider: 'string', path: 'string' })['~standard'],
  },
})

export const getNodesNodeIdForksIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const postNodesNodeIdForksIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
        'self?': type('string.url').describe('A link to the canonical API endpoint of this node.'),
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
    })['~standard'],
  },
})

export const getNodesNodeIdIdentifiersIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdInstitutionsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdLinkedNodesIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdLogsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdPreprintsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdViewOnlyLinksIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getNodesNodeIdViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string', link_id: 'string' })['~standard'] },
})

export const getNodesNodeIdWikisIndexHandler = defineHandler({
  param: { '~standard': type({ node_id: 'string' })['~standard'] },
})

export const getPreprintProvidersIndexHandler = defineHandler({})

export const getPreprintProvidersPreprintProviderIdIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_provider_id: 'string' })['~standard'] },
})

export const getPreprintProvidersPreprintProviderIdLicensesIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_provider_id: 'string' })['~standard'] },
})

export const getPreprintProvidersPreprintProviderIdPreprintsIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_provider_id: 'string' })['~standard'] },
})

export const getPreprintProvidersPreprintProviderIdTaxonomiesIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_provider_id: 'string' })['~standard'] },
})

export const getPreprintsIndexHandler = defineHandler({})

export const postPreprintsIndexHandler = defineHandler({
  json: {
    '~standard': type({
      'attributes?': type({
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the preprint was created, as an iso8601 formatted timestamp.',
        ),
        'date_modified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
        ),
        'date_published?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the preprint was published, as an iso8601 formatted timestamp.',
        ),
        'doi?': type('string').describe(
          'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
        ),
        'is_preprint_orphan?': type('boolean').describe(
          "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
        ),
        'license_record?': type('string').describe(
          'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
        ),
        'subjects?': type('string[]').describe(
          'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
        ),
      }).describe('The properties of the preprint entity.'),
      'id?': type('string').describe('The identifier of the preprint entity.'),
      'links?': type({
        'doi?': type('string.url').describe(
          'The URL representation of the DOI entered by the user for the preprint manuscript.',
        ),
        'html?': type('string.url').describe(
          'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
        ),
        'preprint_doi?': type('string.url').describe(
          'The URL representation of the OSF assigned DOI for the preprint.',
        ),
        'self?': type('string.url').describe('A link to the detail page for the preprint.'),
      }).describe('URLs to alternative representations of the preprint entity.'),
      relationships: type({
        'bibliographic_contributors?': type('string').describe(
          'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
        ),
        'citation?': type('string').describe('A relationship to the citation of the preprint.'),
        'identifiers?': type('string').describe(
          'A relationship to the identifiers associated with the preprint.',
        ),
        'license?': type('string').describe(
          'A relationship to the license that has been applied to the preprint.',
        ),
        node: type('string').describe(
          'A relationship to the node that was created for the preprint, or from which the preprint was created.',
        ),
        primary_file: type('string').describe(
          "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
        ),
        provider: type('string').describe(
          'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the preprint entity.',
      ),
      type: type('string').describe('The type identifier of the preprint entity (`preprints`).'),
    })['~standard'],
  },
})

export const getPreprintsPreprintIdIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
})

export const patchPreprintsPreprintIdIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
})

export const getPreprintsPreprintIdBibliographicContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
})

export const getPreprintsPreprintIdCitationIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
})

export const getPreprintsPreprintIdCitationStyleIdIndexHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string', preprint_id: 'string' })['~standard'] },
})

export const getPreprintsPreprintIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
})

export const postPreprintsPreprintIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'attributes?': type({
        'bibliographic?': type('boolean').describe(
          'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
        ),
        'index?': type('number.integer').describe(
          "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
        ),
        'permission?': type("'read' | 'write' | 'admin'").describe(
          "The permission level of the contributor. The default value is 'write'.",
        ),
        'unregistered_contributor?': type('string').describe(
          'The assigned name of the contributor if the contributor has not yet claimed their account.',
        ),
      }).describe('The properties of the contributor entity.'),
      'id?': type('string').describe(
        'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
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
    })['~standard'],
  },
})

export const getPreprintsPreprintIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ preprint_id: 'string', user_id: 'string' })['~standard'] },
})

export const getRegistrationsIndexHandler = defineHandler({})

export const getRegistrationsRegistrationIdIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const patchRegistrationsRegistrationIdIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      attributes: type({
        'category?': type(
          "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
        ).describe('The category of the registered node.'),
        'collection?': type('boolean').describe(
          'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
        ),
        'current_user_can_comment?': type('boolean').describe(
          'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
        ),
        'current_user_permissions?': type('string[]').describe(
          'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
        ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the registered node was created, as an iso8601 formatted timestamp.',
        ),
        'date_modified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
        ),
        'date_registered?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which this registration was created, as an iso8601 formatted timestamp.',
        ),
        'date_withdrawn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
        ),
        'description?': type('string').describe('The description of the registered node.'),
        'embargo_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
        ),
        'fork?': type('boolean').describe(
          'Whether or not this registration represents a fork of another node.',
        ),
        'node_license?': type('string').describe(
          'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
        ),
        'pending_embargo_approval?': type('boolean').describe(
          'Whether or not the embargo associated with this registration is pending approval from project administrators.',
        ),
        'pending_registration_approval?': type('boolean').describe(
          'Whether or not the registration is pending approval from project administrators.',
        ),
        'pending_withdrawal?': type('boolean').describe(
          'Whether or not the registration is pending approval for withdrawal from project administrators.',
        ),
        'preprint?': type('boolean').describe(
          'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
        ),
        'public?': type('boolean').describe('Whether or not the registration is publicly visible.'),
        'registered_meta?': type('string').describe(
          'A dictionary with supplemental registration questions and responses.',
        ),
        'registration?': type('boolean').describe(
          'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
        ),
        'registration_supplement?': type('string').describe(
          'The title of the registration schema this registration conforms to.',
        ),
        'tags?': type('string[]').describe('A list of strings that describe the registered node.'),
        'template_from?': type('string').describe(
          'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
        ),
        'title?': type('string').describe('The title of the registered node.'),
        'withdrawal_justification?': type('string').describe(
          'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
        ),
        'withdrawn?': type('boolean').describe(
          'Whether or not this registration has been withdrawn.',
        ),
      }).describe('The properties of the registration entity.'),
      id: type('string').describe('The unique identifier of the registration.'),
      links: type({
        'html?': type('string.url').describe("A link to the registration's page on the OSF."),
        'self?': type('string.url').describe(
          'A link to the canonical API endpoint of this registration.',
        ),
      }).describe('URLs to alternative representations of the registrations entity.'),
      relationships: type({
        'affiliated_institutions?': type('string').describe(
          'A link to the list of institutions this registration is affiliated with.',
        ),
        'children?': type('string').describe(
          "A link to the list of the registered node's children (components).",
        ),
        'citation?': type('string').describe(
          'A link to the citation details of this registration.',
        ),
        'comments?': type('string').describe(
          'A link to the list of comments on this registration.',
        ),
        'contributors?': type('string').describe(
          'A link to the list of contributors on this registration.',
        ),
        'files?': type('string').describe(
          'A link to the list of storage providers that have been enabled on this registration.',
        ),
        'forks?': type('string').describe(
          'A link to the list of nodes that are forks of this registration.',
        ),
        'identifiers?': type('string').describe(
          'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
        ),
        'linked_nodes?': type('string').describe(
          'A link to the list of nodes that are linked to this registration.',
        ),
        'logs?': type('string').describe(
          'A link to the list of log actions pertaining to this registration.',
        ),
        'node_links?': type('string').describe(
          'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
        ),
        'parent?': type('string').describe(
          'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
        ),
        'registered_by?': type('string').describe(
          'A link to the user that initiated this registration.',
        ),
        'registered_from?': type('string').describe(
          'A link to the node that this registration was registered from.',
        ),
        'registration_schema?': type('string').describe(
          'A link to the metaschema that this registration conforms to.',
        ),
        'root?': type('string').describe(
          'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
        ),
        'view_only_links?': type('string').describe(
          'A link to the list of view only links that have been created for this registration.',
        ),
        'wikis?': type('string').describe(
          'A link to the list of wiki pages for this registration.',
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the registration entity.',
      ),
      type: type('string').describe(
        'The type identifier of the registration entity (`registrations`).',
      ),
    })['~standard'],
  },
})

export const getRegistrationsRegistrationIdChildrenIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdCitationsIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdCitationsCitationIdIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string', citation_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdCommentsIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdContributorsIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdContributorsUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string', user_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdFilesIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdFilesProviderIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string', provider: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdFilesProviderPathIndexHandler = defineHandler({
  param: {
    '~standard': type({ registration_id: 'string', provider: 'string', path: 'string' })[
      '~standard'
    ],
  },
})

export const getRegistrationsRegistrationIdForksIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const postRegistrationsRegistrationIdForksIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      attributes: type({
        'category?': type(
          "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
        ).describe('The category of the registered node.'),
        'collection?': type('boolean').describe(
          'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
        ),
        'current_user_can_comment?': type('boolean').describe(
          'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
        ),
        'current_user_permissions?': type('string[]').describe(
          'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
        ),
        'date_created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the registered node was created, as an iso8601 formatted timestamp.',
        ),
        'date_modified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
        ),
        'date_registered?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which this registration was created, as an iso8601 formatted timestamp.',
        ),
        'date_withdrawn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
        ),
        'description?': type('string').describe('The description of the registered node.'),
        'embargo_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
        ),
        'fork?': type('boolean').describe(
          'Whether or not this registration represents a fork of another node.',
        ),
        'node_license?': type('string').describe(
          'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
        ),
        'pending_embargo_approval?': type('boolean').describe(
          'Whether or not the embargo associated with this registration is pending approval from project administrators.',
        ),
        'pending_registration_approval?': type('boolean').describe(
          'Whether or not the registration is pending approval from project administrators.',
        ),
        'pending_withdrawal?': type('boolean').describe(
          'Whether or not the registration is pending approval for withdrawal from project administrators.',
        ),
        'preprint?': type('boolean').describe(
          'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
        ),
        'public?': type('boolean').describe('Whether or not the registration is publicly visible.'),
        'registered_meta?': type('string').describe(
          'A dictionary with supplemental registration questions and responses.',
        ),
        'registration?': type('boolean').describe(
          'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
        ),
        'registration_supplement?': type('string').describe(
          'The title of the registration schema this registration conforms to.',
        ),
        'tags?': type('string[]').describe('A list of strings that describe the registered node.'),
        'template_from?': type('string').describe(
          'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
        ),
        'title?': type('string').describe('The title of the registered node.'),
        'withdrawal_justification?': type('string').describe(
          'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
        ),
        'withdrawn?': type('boolean').describe(
          'Whether or not this registration has been withdrawn.',
        ),
      }).describe('The properties of the registration entity.'),
      id: type('string').describe('The unique identifier of the registration.'),
      links: type({
        'html?': type('string.url').describe("A link to the registration's page on the OSF."),
        'self?': type('string.url').describe(
          'A link to the canonical API endpoint of this registration.',
        ),
      }).describe('URLs to alternative representations of the registrations entity.'),
      relationships: type({
        'affiliated_institutions?': type('string').describe(
          'A link to the list of institutions this registration is affiliated with.',
        ),
        'children?': type('string').describe(
          "A link to the list of the registered node's children (components).",
        ),
        'citation?': type('string').describe(
          'A link to the citation details of this registration.',
        ),
        'comments?': type('string').describe(
          'A link to the list of comments on this registration.',
        ),
        'contributors?': type('string').describe(
          'A link to the list of contributors on this registration.',
        ),
        'files?': type('string').describe(
          'A link to the list of storage providers that have been enabled on this registration.',
        ),
        'forks?': type('string').describe(
          'A link to the list of nodes that are forks of this registration.',
        ),
        'identifiers?': type('string').describe(
          'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
        ),
        'linked_nodes?': type('string').describe(
          'A link to the list of nodes that are linked to this registration.',
        ),
        'logs?': type('string').describe(
          'A link to the list of log actions pertaining to this registration.',
        ),
        'node_links?': type('string').describe(
          'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
        ),
        'parent?': type('string').describe(
          'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
        ),
        'registered_by?': type('string').describe(
          'A link to the user that initiated this registration.',
        ),
        'registered_from?': type('string').describe(
          'A link to the node that this registration was registered from.',
        ),
        'registration_schema?': type('string').describe(
          'A link to the metaschema that this registration conforms to.',
        ),
        'root?': type('string').describe(
          'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
        ),
        'view_only_links?': type('string').describe(
          'A link to the list of view only links that have been created for this registration.',
        ),
        'wikis?': type('string').describe(
          'A link to the list of wiki pages for this registration.',
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the registration entity.',
      ),
      type: type('string').describe(
        'The type identifier of the registration entity (`registrations`).',
      ),
    })['~standard'],
  },
})

export const getRegistrationsRegistrationIdIdentifiersIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdInstitutionsIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdLinkedNodesIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdLogsIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdViewOnlyLinksIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string', link_id: 'string' })['~standard'] },
})

export const getRegistrationsRegistrationIdWikisIndexHandler = defineHandler({
  param: { '~standard': type({ registration_id: 'string' })['~standard'] },
})

export const getSchemaResponsesIndexHandler = defineHandler({})

export const postSchemaResponsesIndexHandler = defineHandler({
  json: {
    '~standard': type({
      attributes: type({
        'date_created?': type('number.integer').describe(
          'The date the Schema Response was created',
        ),
        'date_modified?': type('number.integer').describe(
          'The date the Schema Response was most recently changed.',
        ),
        'date_submitted?': type('number.integer').describe(
          'The date the Schema Response was submitted for approval.',
        ),
        'is_original_response?': type('boolean').describe(
          'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
        ),
        'is_pending_current_user_approval?': type('boolean').describe(
          'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
        ),
        'reviews_state?': type(
          "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
        ).describe(
          'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
        ),
        'revision_justification?': type('string').describe(
          'A user provided string representing the reason a new Schema Response was needed.',
        ),
        'revision_responses?': type({}).describe(
          'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
        ),
        'updated_response_keys?': type('unknown[]').describe(
          'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
        ),
      }).describe('The properties of the Schema Response.'),
      'id?': type('string').describe('The unique identifier of the Schema Response.'),
      'links?': type({
        'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
      }).describe('URLs to alternative representations of the Schema Response entity.'),
      'relationships?': type({
        'actions?': type('string.url').describe(
          'A link to the Registration Schema Actions endpoint for this Schema Response.',
        ),
        'initiated_by?': type('string.url').describe(
          'A link to the User who initiated the creation of the Schema Response.',
        ),
        'registration?': type('string.url').describe(
          'A link to the Registration for this Schema Response.',
        ),
        'registration_schema?': type('string.url').describe(
          'A link to the Registration Schema for this Schema Response.',
        ),
      }).describe(
        'Links to other entities or entity collections that have a relationship to the file entity.',
      ),
      type: type('string').describe(
        'The type identifier of the Schema Response (`schema-response`).',
      ),
    })['~standard'],
  },
})

export const getSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
})

export const deleteSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
})

export const patchSchemaResponsesSchemaResponseIdHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      attributes: type({
        'date_created?': type('number.integer').describe(
          'The date the Schema Response was created',
        ),
        'date_modified?': type('number.integer').describe(
          'The date the Schema Response was most recently changed.',
        ),
        'date_submitted?': type('number.integer').describe(
          'The date the Schema Response was submitted for approval.',
        ),
        'is_original_response?': type('boolean').describe(
          'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
        ),
        'is_pending_current_user_approval?': type('boolean').describe(
          'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
        ),
        'reviews_state?': type(
          "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
        ).describe(
          'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
        ),
        'revision_justification?': type('string').describe(
          'A user provided string representing the reason a new Schema Response was needed.',
        ),
        'revision_responses?': type({}).describe(
          'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
        ),
        'updated_response_keys?': type('unknown[]').describe(
          'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
        ),
      }).describe('The properties of the Schema Response.'),
      'id?': type('string').describe('The unique identifier of the Schema Response.'),
      'links?': type({
        'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
      }).describe('URLs to alternative representations of the Schema Response entity.'),
      'relationships?': type({
        'actions?': type('string.url').describe(
          'A link to the Registration Schema Actions endpoint for this Schema Response.',
        ),
        'initiated_by?': type('string.url').describe(
          'A link to the User who initiated the creation of the Schema Response.',
        ),
        'registration?': type('string.url').describe(
          'A link to the Registration for this Schema Response.',
        ),
        'registration_schema?': type('string.url').describe(
          'A link to the Registration Schema for this Schema Response.',
        ),
      }).describe(
        'Links to other entities or entity collections that have a relationship to the file entity.',
      ),
      type: type('string').describe(
        'The type identifier of the Schema Response (`schema-response`).',
      ),
    })['~standard'],
  },
})

export const getSchemaResponsesSchemaResponseIdActionsIndexHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
})

export const postSchemaResponsesSchemaResponseIdActionsIndexHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
})

export const getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ schema_response_id: 'string', schema_response_action_id: 'string' })[
        '~standard'
      ],
    },
  },
)

export const getSchemaResponsesSchemaResponseIdSchemaBlocksIndexHandler = defineHandler({
  param: { '~standard': type({ schema_response_id: 'string' })['~standard'] },
})

export const getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdHandler =
  defineHandler({
    param: {
      '~standard': type({ schema_response_id: 'string', schema_response_block_id: 'string' })[
        '~standard'
      ],
    },
  })

export const getSchemasRegistrationsIndexHandler = defineHandler({})

export const getSchemasRegistrationsRegistrationSchemaIdHandler = defineHandler({
  param: { '~standard': type({ registration_schema_id: 'string' })['~standard'] },
})

export const getTaxonomiesIndexHandler = defineHandler({})

export const getTaxonomiesTaxonomyIdIndexHandler = defineHandler({
  param: { '~standard': type({ taxonomy_id: 'string' })['~standard'] },
})

export const getUsersIndexHandler = defineHandler({})

export const getUsersUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const patchUsersUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      attributes: type({
        active: type('boolean').describe('Whether or not the user is an active user.'),
        date_registered: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the user registered their account, as an iso8601 formatted timestamp.',
        ),
        'family_name?': type('string').describe(
          'The family name of the user, used for bibliographic citations.',
        ),
        full_name: type('string').describe(
          'The full name of the user, used for display on the OSF.',
        ),
        'given_name?': type('string').describe(
          'The given name of the user, used for bibliographic citations.',
        ),
        'locale?': type('string').describe("The user's locale, e.g. 'en_US'."),
        'middle_names?': type('string').describe(
          'The middle names of the user, used for bibliographic citations.',
        ),
        'suffix?': type('string').describe(
          'The suffix of the user, used for bibliographic citations.',
        ),
        'timezone?': type('string').describe("The user's timezone, e.g. 'Etc/UTC'."),
      }).describe('The properties of the user entity.'),
      id: type('string').describe('The unique identifier of the user entity.'),
      links: type({
        'html?': type('string.url').describe("A link to the user's profile page on the OSF."),
        'profile_image?': type('string.url').describe("A link to the user's profile image."),
      }).describe('URLs to alternative representations of the user entity.'),
      relationships: type({
        'institutions?': type('string').describe(
          'A link to the list of institutions the user is affiliated with.',
        ),
        'nodes?': type('string').describe(
          'A link to the list of nodes the user is a contributor to.',
        ),
      }).describe(
        'URLs to other entities or entity collections that have a relationship to the user entity.',
      ),
      type: type('string').describe('The type identifier of the user entity (`users`).'),
    })['~standard'],
  },
})

export const getUsersUserIdAddonsIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getUsersUserIdAddonsProviderIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', provider: 'string' })['~standard'] },
})

export const getUsersUserIdAddonsProviderAccountsIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', provider: 'string' })['~standard'] },
})

export const getUsersUserIdAddonsProviderAccountsAccountIdIndexHandler = defineHandler({
  param: {
    '~standard': type({ user_id: 'string', provider: 'string', account_id: 'string' })['~standard'],
  },
})

export const getUsersUserIdInstitutionsIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getUsersUserIdNodesIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getUsersUserIdPreprintsIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getUsersUserIdRegistrationsIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const getViewOnlyLinksLinkIdIndexHandler = defineHandler({
  param: { '~standard': type({ link_id: 'string' })['~standard'] },
})

export const getViewOnlyLinksLinkIdNodesIndexHandler = defineHandler({
  param: { '~standard': type({ link_id: 'string' })['~standard'] },
})

export const getWikisWikiIdIndexHandler = defineHandler({
  param: { '~standard': type({ wiki_id: 'string' })['~standard'] },
})

export const getWikisWikiIdContentIndexHandler = defineHandler({
  param: { '~standard': type({ wiki_id: 'string' })['~standard'] },
})
