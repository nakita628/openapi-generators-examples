import { Elysia, t } from 'elysia'
import { ActionModel } from './model'

export const action = new Elysia()
  .get('/action/organization_activity_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_activity_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get the activity stream of an organization',
      description: "Return an organization's activity stream",
      operationId: 'getActionOrganization_activity_list',
    },
  })
  .get('/action/organization_activity_list_html', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_activity_list_htmlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get the activity stream of an organization, HTML format',
      description: "Return an organization's activity stream as HTML",
      operationId: 'getActionOrganization_activity_list_html',
    },
  })
  .get('/action/organization_autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_autocompleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get names of organizations that match a query string',
      description: 'Return a list of organization names that contain a string',
      operationId: 'getActionOrganization_autocomplete',
    },
  })
  .get('/action/organization_follower_count', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_follower_countQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get number of followers of an organization',
      description: 'Return the number of followers of an organization',
      operationId: 'getActionOrganization_follower_count',
    },
  })
  .get('/action/organization_follower_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_follower_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get users following an organization',
      description: 'Return a list of users that are following a given organization',
      operationId: 'getActionOrganization_follower_list',
    },
  })
  .get('/action/organization_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get names of all organizations',
      description: 'Returns the names of all indexed organizations',
      operationId: 'getActionOrganization_list',
    },
  })
  .get('/action/organization_list_for_user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_list_for_userQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get organizations that a user has a given permission for',
      description: 'Return the organizations that the user has a given permission for',
      operationId: 'getActionOrganization_list_for_user',
    },
  })
  .get('/action/organization_revision_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_revision_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get organization revisions',
      description: "Return an organization's revisions",
      operationId: 'getActionOrganization_revision_list',
    },
  })
  .get('/action/organization_show', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionOrganization_showQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get details of a specific organization',
      description: 'Return the details of an organization',
      operationId: 'getActionOrganization_show',
    },
  })
  .get('/action/package_activity_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_activity_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get the activity stream of a package (dataset)',
      description: "Returns a package's activity stream",
      operationId: 'getActionPackage_activity_list',
    },
  })
  .get('/action/package_activity_list_html', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_activity_list_htmlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get the activity stream of a package (dataset), HTML format',
      description:
        "The activity stream is rendered as a snippet of HTML meant to be included in an HTML pag, i.e it doesn't have any header or footer.",
      operationId: 'getActionPackage_activity_list_html',
    },
  })
  .get('/action/package_autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_autocompleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Find packages (datasets) matching a query',
      description: 'Return a list of datasets that match a string',
      operationId: 'getActionPackage_autocomplete',
    },
  })
  .get('/action/package_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get a list of all packages (datasets)',
      description: 'Returns the names of all indexed packages (datasets)',
      operationId: 'getActionPackage_list',
    },
  })
  .get('/action/package_relationships_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_relationships_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get package (dataset) relationships',
      description: "Return a dataset's relationships",
      operationId: 'getActionPackage_relationships_list',
    },
  })
  .get('/action/package_revision_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_revision_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get list of revisions for a package (dataset)',
      description: "Return a dataset's revision as a list of dictionaries",
      operationId: 'getActionPackage_revision_list',
    },
  })
  .get('/action/package_search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_searchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Find packages (datasets) matching query terms',
      description: 'Searches for packages (datasets) matching the specified query terms',
      operationId: 'getActionPackage_search',
    },
  })
  .get('/action/package_show', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionPackage_showQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get metadata about one specific package (dataset)',
      description:
        'Returns metadata about the package (dataset) corresponding to the specified unique name',
      operationId: 'getActionPackage_show',
    },
  })
  .get('/action/related_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionRelated_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Gets items related to a package (dataset)',
      description: "Returns a dataset's related items.",
      operationId: 'getActionRelated_list',
    },
  })
  .get('/action/resource_search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionResource_searchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Find resources',
      description:
        'Returns a dictionary with two fields ``count`` and ``results``.             The ``count`` field contains the total number of Resources                found without the limit or query parameters having an effect.             The ``results`` field is a list of dictized Resource objects.             The query parameter is a required field. It is a string in                the form ``{field}:{term}`` or a list of strings, each of the             same form. Within each string, ``{field}`` is a field or extra             field on the Resource domain object.',
      operationId: 'getActionResource_search',
    },
  })
  .get('/action/resource_show', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionResource_showQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get metadata for a specific resource',
      description: 'Return the metadata of a resource',
      operationId: 'getActionResource_show',
    },
  })
  .get('/action/status_show', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get the site status',
      description: 'Returns the site status',
      operationId: 'getActionStatus_show',
    },
  })
  .get('/action/tag_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionModel.getActionTag_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['action'],
      summary: 'Get a list of tags',
      description: 'Returns the names of all indexed tags',
      operationId: 'getActionTag_list',
    },
  })
