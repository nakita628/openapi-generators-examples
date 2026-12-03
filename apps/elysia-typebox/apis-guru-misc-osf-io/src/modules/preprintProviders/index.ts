import { Elysia, t } from 'elysia'
import { PreprintProvidersModel } from './model'

export const preprintProviders = new Elysia()
  .get('/preprint_providers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprint Providers'],
      summary: 'List all preprint providers',
      description:
        '\nA paginated list of all preprint providers. The returned preprint providers are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprint providers that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/?filter[id]=osf.\n\nPreprint Providers may be filtered by their `id`, `name`,  and `description`',
      operationId: 'preprint_provider_list',
    },
  })
  .get('/preprint_providers/:preprint_provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintProvidersModel.preprint_provider_detailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprint Providers'],
      summary: 'Retrieve a preprint provider',
      description:
        'Retrieves the details of a preprint provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint provider, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Acceptable Subjects Structure\nEach preprint provider specifies acceptable subjects.\n`subjects_acceptable` is an array found in `attributes`.\nSubjects consist of general parent subjects (e.g., Engineering), more specific child subjects (e.g., Aerospace Engineering), and even more specific grandchild subjects (e.g., Aerodynamics and Fluid Mechanics). Subjects can only be nested 3 deep.\n\n\n    "subjects_acceptable": [\n        [\n            [\n                # Parent Subject:\n                # Architecture\n                "584240d954be81056ceca9e5",\n\n                # Child Subject:\n                # Architectural Engineering\n                "584240da54be81056cecac87"\n            ],\n            # Include all Architectural Engineering\'s children:\n            true\n        ],\n        [\n            [\n                # Parent Subject:\n                # Engineering\n                "584240da54be81056cecaca9",\n\n                # Child Subject:\n                # Aerospace Engineering\n                "584240db54be81056cecacd6",\n\n                # Grandchild Subject:\n                # Aerodynamics and Fluid Mechanics\n                "584240da54be81056cecaa74"\n            ],\n            # All nestings 3 deep must be false\n            false\n        ]\n    ]\n\nThe above structure would allow Architecture, Architectural Engineering, all of Architectural Engineering\'s children, Engineering, Aerospace Engineering, and Aerodynamics and Fluid Mechanics.',
      operationId: 'preprint_provider_detail',
    },
  })
  .get('/preprint_providers/:preprint_provider_id/licenses', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintProvidersModel.preprint_provider_licenses_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprint Providers'],
      summary: 'List all licenses',
      description:
        '\nA paginated list of the licenses allowed by a preprint provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprint_provider_licenses_list',
    },
  })
  .get('/preprint_providers/:preprint_provider_id/preprints', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintProvidersModel.preprint_providers_preprints_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprint Providers'],
      summary: 'List all preprints',
      description:
        '\nA paginated list of preprints from the specified preprint provider. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary with keys that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/osf/preprints/?filter[is_published]=true.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
      operationId: 'preprint_providers_preprints_list',
    },
  })
  .get('/preprint_providers/:preprint_provider_id/taxonomies', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreprintProvidersModel.preprint_provider_taxonomies_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Preprint Providers'],
      summary: 'List all taxonomies',
      description:
        '\nA paginated list of the taxonomies for a preprint provider. The returned preprint providers taxonomies are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprint_provider_taxonomies_list',
    },
  })
