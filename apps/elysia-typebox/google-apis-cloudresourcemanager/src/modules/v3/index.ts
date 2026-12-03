import { Elysia } from 'elysia'
import {
  EffectiveTagSchema,
  FolderSchema,
  LienSchema,
  ListEffectiveTagsResponseSchema,
  ListFoldersResponseSchema,
  ListLiensResponseSchema,
  ListProjectsResponseSchema,
  ListTagBindingsResponseSchema,
  ListTagHoldsResponseSchema,
  ListTagKeysResponseSchema,
  ListTagValuesResponseSchema,
  OperationSchema,
  OrganizationSchema,
  ProjectSchema,
  SearchFoldersResponseSchema,
  SearchOrganizationsResponseSchema,
  SearchProjectsResponseSchema,
  StatusSchema,
  TagBindingSchema,
  TagHoldSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    EffectiveTag: EffectiveTagSchema,
    Folder: FolderSchema,
    Lien: LienSchema,
    ListEffectiveTagsResponse: ListEffectiveTagsResponseSchema,
    ListFoldersResponse: ListFoldersResponseSchema,
    ListLiensResponse: ListLiensResponseSchema,
    ListProjectsResponse: ListProjectsResponseSchema,
    ListTagBindingsResponse: ListTagBindingsResponseSchema,
    ListTagHoldsResponse: ListTagHoldsResponseSchema,
    ListTagKeysResponse: ListTagKeysResponseSchema,
    ListTagValuesResponse: ListTagValuesResponseSchema,
    Operation: OperationSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    SearchFoldersResponse: SearchFoldersResponseSchema,
    SearchOrganizationsResponse: SearchOrganizationsResponseSchema,
    SearchProjectsResponse: SearchProjectsResponseSchema,
    Status: StatusSchema,
    TagBinding: TagBindingSchema,
    TagHold: TagHoldSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/v3/effectiveTags', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerEffectiveTagsListQuery,
    response: { 200: 'ListEffectiveTagsResponse' },
    detail: {
      tags: ['effectiveTags'],
      description:
        'Return a list of effective tags for the given Google Cloud resource, as specified in `parent`.',
      operationId: 'cloudresourcemanager.effectiveTags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerFoldersListQuery,
    response: { 200: 'ListFoldersResponse' },
    detail: {
      tags: ['folders'],
      description:
        'Lists the folders that are direct descendants of supplied parent resource. `list()` provides a strongly consistent view of the folders underneath the specified parent resource. `list()` returns folders sorted based upon the (ascending) lexical ordering of their display_name. The caller must have `resourcemanager.folders.list` permission on the identified parent.',
      operationId: 'cloudresourcemanager.folders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/folders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerFoldersCreateQuery,
    body: 'Folder',
    response: { 200: 'Operation' },
    detail: {
      tags: ['folders'],
      description:
        "Creates a folder in the resource hierarchy. Returns an `Operation` which can be used to track the progress of the folder creation workflow. Upon success, the `Operation.response` field will be populated with the created Folder. In order to succeed, the addition of this new folder must not violate the folder naming, height, or fanout constraints. + The folder's `display_name` must be distinct from all other folders that share its parent. + The addition of the folder must not cause the active folder hierarchy to exceed a height of 10. Note, the full active + deleted folder hierarchy is allowed to reach a height of 20; this provides additional headroom when moving folders that contain deleted folders. + The addition of the folder must not cause the total number of folders under its parent to exceed 300. If the operation fails due to a folder constraint violation, some errors may be returned by the `CreateFolder` request, with status code `FAILED_PRECONDITION` and an error description. Other folder constraint violations will be communicated in the `Operation`, with the specific `PreconditionFailure` returned in the details list in the `Operation.error` field. The caller must have `resourcemanager.folders.create` permission on the identified parent.",
      operationId: 'cloudresourcemanager.folders.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/folders:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerFoldersSearchQuery,
    response: { 200: 'SearchFoldersResponse' },
    detail: {
      tags: ['folders'],
      description:
        'Search for folders that match specific filter criteria. `search()` provides an eventually consistent view of the folders a user has access to which meet the specified filter criteria. This will only return folders on which the caller has the permission `resourcemanager.folders.get`.',
      operationId: 'cloudresourcemanager.folders.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/liens', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerLiensListQuery,
    response: { 200: 'ListLiensResponse' },
    detail: {
      tags: ['liens'],
      description:
        'List all Liens applied to the `parent` resource. Callers of this method will require permission on the `parent` resource. For example, a Lien with a `parent` of `projects/1234` requires permission `resourcemanager.projects.get`.',
      operationId: 'cloudresourcemanager.liens.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/liens', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerLiensCreateQuery,
    body: 'Lien',
    response: { 200: 'Lien' },
    detail: {
      tags: ['liens'],
      description:
        'Create a Lien which applies to the resource denoted by the `parent` field. Callers of this method will require permission on the `parent` resource. For example, applying to `projects/1234` requires permission `resourcemanager.projects.updateLiens`. NOTE: Some resources may limit the number of Liens which may be applied.',
      operationId: 'cloudresourcemanager.liens.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/organizations:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerOrganizationsSearchQuery,
    response: { 200: 'SearchOrganizationsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Searches organization resources that are visible to the user and satisfy the specified filter. This method returns organizations in an unspecified order. New organizations do not necessarily appear at the end of the results, and may take a small amount of time to appear. Search will only return organizations on which the user has the permission `resourcemanager.organizations.get` or has super admin privileges.',
      operationId: 'cloudresourcemanager.organizations.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerProjectsListQuery,
    response: { 200: 'ListProjectsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists projects that are direct children of the specified folder or organization resource. `list()` provides a strongly consistent view of the projects underneath the specified parent resource. `list()` returns projects sorted based upon the (ascending) lexical ordering of their `display_name`. The caller must have `resourcemanager.projects.list` permission on the identified parent.',
      operationId: 'cloudresourcemanager.projects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerProjectsCreateQuery,
    body: 'Project',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Request that a new project be created. The result is an `Operation` which can be used to track the creation process. This process usually takes a few seconds, but can sometimes take much longer. The tracking `Operation` is automatically deleted after a few hours, so there is no need to call `DeleteOperation`.',
      operationId: 'cloudresourcemanager.projects.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/projects:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerProjectsSearchQuery,
    response: { 200: 'SearchProjectsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Search for projects that the caller has the `resourcemanager.projects.get` permission on, and also satisfy the specified query. This method returns projects in an unspecified order. This method is eventually consistent with project mutations; this means that a newly created project may not appear in the results or recent updates to an existing project may not be reflected in the results. To retrieve the latest state of a project, use the GetProject method.',
      operationId: 'cloudresourcemanager.projects.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/tagBindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagBindingsListQuery,
    response: { 200: 'ListTagBindingsResponse' },
    detail: {
      tags: ['tagBindings'],
      description:
        'Lists the TagBindings for the given Google Cloud resource, as specified with `parent`. NOTE: The `parent` field is expected to be a full resource name: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      operationId: 'cloudresourcemanager.tagBindings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/tagBindings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagBindingsCreateQuery,
    body: 'TagBinding',
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagBindings'],
      description: 'Creates a TagBinding between a TagValue and a Google Cloud resource.',
      operationId: 'cloudresourcemanager.tagBindings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/tagKeys', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagKeysListQuery,
    response: { 200: 'ListTagKeysResponse' },
    detail: {
      tags: ['tagKeys'],
      description: 'Lists all TagKeys for a parent resource.',
      operationId: 'cloudresourcemanager.tagKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/tagKeys', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagKeysCreateQuery,
    body: 'TagKey',
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagKeys'],
      description:
        'Creates a new TagKey. If another request with the same parameters is sent while the original request is in process, the second request will receive an error. A maximum of 1000 TagKeys can exist under a parent at any given time.',
      operationId: 'cloudresourcemanager.tagKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/tagKeys/namespaced', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagKeysGetNamespacedQuery,
    response: { 200: 'TagKey' },
    detail: {
      tags: ['tagKeys'],
      description:
        'Retrieves a TagKey by its namespaced name. This method will return `PERMISSION_DENIED` if the key does not exist or the user does not have permission to view it.',
      operationId: 'cloudresourcemanager.tagKeys.getNamespaced',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/tagValues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagValuesListQuery,
    response: { 200: 'ListTagValuesResponse' },
    detail: {
      tags: ['tagValues'],
      description: 'Lists all TagValues for a specific TagKey.',
      operationId: 'cloudresourcemanager.tagValues.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/tagValues', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagValuesCreateQuery,
    body: 'TagValue',
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagValues'],
      description:
        'Creates a TagValue as a child of the specified TagKey. If a another request with the same parameters is sent while the original request is in process the second request will receive an error. A maximum of 1000 TagValues can exist under a TagKey at any given time.',
      operationId: 'cloudresourcemanager.tagValues.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/tagValues/namespaced', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.cloudresourcemanagerTagValuesGetNamespacedQuery,
    response: { 200: 'TagValue' },
    detail: {
      tags: ['tagValues'],
      description:
        'Retrieves a TagValue by its namespaced name. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it.',
      operationId: 'cloudresourcemanager.tagValues.getNamespaced',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.cloudresourcemanagerTagValuesGetParams,
    query: V3Model.cloudresourcemanagerTagValuesGetQuery,
    response: { 200: 'TagValue' },
    detail: {
      tags: ['tagValues'],
      description:
        'Retrieves a TagValue. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it.',
      operationId: 'cloudresourcemanager.tagValues.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.cloudresourcemanagerTagValuesTagHoldsDeleteParams,
    query: V3Model.cloudresourcemanagerTagValuesTagHoldsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagValues'],
      description: 'Deletes a TagHold.',
      operationId: 'cloudresourcemanager.tagValues.tagHolds.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .patch('/v3/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.cloudresourcemanagerTagValuesPatchParams,
    query: V3Model.cloudresourcemanagerTagValuesPatchQuery,
    body: 'TagValue',
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagValues'],
      description: 'Updates the attributes of the TagValue resource.',
      operationId: 'cloudresourcemanager.tagValues.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/:parent/tagHolds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.cloudresourcemanagerTagValuesTagHoldsListParams,
    query: V3Model.cloudresourcemanagerTagValuesTagHoldsListQuery,
    response: { 200: 'ListTagHoldsResponse' },
    detail: {
      tags: ['tagValues'],
      description: 'Lists TagHolds under a TagValue.',
      operationId: 'cloudresourcemanager.tagValues.tagHolds.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v3/:parent/tagHolds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.cloudresourcemanagerTagValuesTagHoldsCreateParams,
    query: V3Model.cloudresourcemanagerTagValuesTagHoldsCreateQuery,
    body: 'TagHold',
    response: { 200: 'Operation' },
    detail: {
      tags: ['tagValues'],
      description:
        'Creates a TagHold. Returns ALREADY_EXISTS if a TagHold with the same resource and origin exists under the same TagValue.',
      operationId: 'cloudresourcemanager.tagValues.tagHolds.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
