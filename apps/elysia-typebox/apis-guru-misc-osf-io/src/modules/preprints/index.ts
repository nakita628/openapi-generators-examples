import { Elysia, t } from 'elysia'
import { PreprintsModel } from './model'

export const preprints = new Elysia()
  .get('/preprints', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'List all preprints',
      description:
        '\nA paginated list of preprints from all preprint providers. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/?filter[provider]=socarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
      operationId: 'preprints_list',
    },
  })
  .post('/preprints', ({ body }) => { throw new Error('Not implemented') }, {
    body: PreprintsModel.preprints_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Create a preprint',
      description:
        'Creates a new preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'preprints_create',
    },
  })
  .get('/preprints/:preprint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Retrieve a preprint',
      description:
        'Retrieves the details of a preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_read',
    },
  })
  .patch('/preprints/:preprint_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_partial_updateParams,
    body: PreprintsModel.preprints_partial_updateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Update a preprint',
      description:
        'Updates the specified preprint by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'preprints_partial_update',
    },
  })
  .get('/preprints/:preprint_id/bibliographic_contributors', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_bibliographic_contributors_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'List all Bibliographic Contributors',
      description:
        'A paginated list of the Preprint\'s Bibliographic Contributors, sorted by their index.\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'preprints_bibliographic_contributors_list',
    },
  })
  .get('/preprints/:preprint_id/citation', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_citation_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Retrieve citation details',
      description:
        'The citation details for a preprint, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the preprint citation.',
      operationId: 'preprints_citation_list',
    },
  })
  .get('/preprints/:preprint_id/citation/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_citation_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Retrieve a styled citation',
      description:
        'The citation for a preprint in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the preprint citation, in the requested style.',
      operationId: 'preprints_citation_read',
    },
  })
  .get('/preprints/:preprint_id/contributors', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_contributors_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'List all Contributors for a Preprint',
      description:
        'A paginated list of the Preprint\'s Contributors, sorted by their index.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of Contributors, the user relationship will not be exposed and the Contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'preprints_contributors_list',
    },
  })
  .post('/preprints/:preprint_id/contributors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_contributors_createParams,
    body: PreprintsModel.preprints_contributors_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Create a Contributor',
      description:
        'Adds a contributor to a Preprint, effectively creating a relationship between the Preprint and a user.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Preprint.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\n\nAll attributes describing the relationship between the Preprint and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_contributors_create',
    },
  })
  .get('/preprints/:preprint_id/contributors/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintsModel.preprints_contributor_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprints'],
      summary: 'Retrieve a contributor',
      description:
        'Retrieves the details of a contributor on this Preprint.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_contributor_read',
    },
  })
